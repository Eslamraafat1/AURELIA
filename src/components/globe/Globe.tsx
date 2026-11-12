"use client";

/**
 * AURELIA globe — a real-time, interactive orthographic globe drawn on a 2D canvas.
 *
 * Why canvas + d3-geo instead of WebGL: the dot-matrix look needs ~5k projected points per frame,
 * which a 2D canvas handles comfortably on phones, with no shader compilation, no GPU memory and a
 * ~40 kB footprint. Landmasses come from Natural Earth (world-atlas, bundled locally), so the
 * globe works offline and never depends on a tile server.
 *
 * Interaction: drag to rotate (with inertia), pinch or Ctrl+wheel or the buttons to zoom, arrow
 * keys to rotate, +/− to zoom. Markers are real <button>s positioned over the canvas, so they are
 * focusable, labelled and clickable; focusing one that is on the far side rotates it into view.
 * The page is never scroll-trapped: plain wheel and vertical touch swipes keep scrolling.
 */
import { geoGraticule10, geoOrthographic, geoEquirectangular, geoPath, type GeoPermissibleObjects } from "d3-geo";
import { Minus, Plus, RotateCcw } from "lucide-react";
import { useEffect, useId, useRef } from "react";
import { feature } from "topojson-client";
import type { Topology } from "topojson-specification";
import { useI18n } from "@/i18n";
import type { GeoPoint } from "@/lib/types";
import { clamp, cn } from "@/lib/utils";

export interface GlobeMarker {
  id: string;
  coords: GeoPoint;
  label: string;
  /** Optional short text inside the marker (e.g. a route stop number). */
  badge?: string;
}

export interface GlobeProps {
  markers: GlobeMarker[];
  selectedId?: string | null;
  onSelect?: (id: string) => void;
  /** Ordered stops; consecutive points are joined by great-circle arcs. */
  route?: GeoPoint[];
  /** Slow idle rotation while nothing is selected. Disabled for reduced-motion users. */
  autoRotate?: boolean;
  /** Where the globe is centred before any interaction. */
  initialCenter?: GeoPoint;
  /** Zoom level used when flying to a selected marker (1 = whole globe). */
  selectedZoom?: number;
  /** Show zoom / reset buttons. */
  controls?: boolean;
  /** "always" keeps every visible marker labelled; "active" labels only hover / focus / selection. */
  labels?: "always" | "active";
  className?: string;
  ariaLabel?: string;
}

const DEG = Math.PI / 180;
const MIN_ZOOM = 1;
const MAX_ZOOM = 3.4;
const MAX_LAT = 78;

interface Dot {
  lng: number; // radians
  sinLat: number;
  cosLat: number;
}

interface View {
  lng: number; // degrees, centre of view
  lat: number;
  zoom: number;
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const shortest = (from: number, to: number) => {
  let d = (to - from) % 360;
  if (d > 180) d -= 360;
  if (d < -180) d += 360;
  return d;
};

/** Sample land on an even-density lat/lng lattice by rasterising it once to an offscreen canvas. */
function buildDots(land: GeoPermissibleObjects, step = 1.55): Dot[] {
  const W = 720;
  const H = 360;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [];
  const projection = geoEquirectangular().fitSize([W, H], { type: "Sphere" });
  ctx.fillStyle = "#000";
  ctx.beginPath();
  geoPath(projection, ctx)(land);
  ctx.fill();
  const data = ctx.getImageData(0, 0, W, H).data;

  const dots: Dot[] = [];
  for (let lat = -58; lat <= 84; lat += step) {
    const cos = Math.cos(lat * DEG);
    const lngStep = step / Math.max(0.18, cos);
    const offset = (Math.round(lat / step) % 2) * (lngStep / 2);
    for (let lng = -180 + offset; lng < 180; lng += lngStep) {
      const px = Math.min(W - 1, Math.floor(((lng + 180) / 360) * W));
      const py = Math.min(H - 1, Math.floor(((90 - lat) / 180) * H));
      if (data[(py * W + px) * 4 + 3] > 120) dots.push({ lng: lng * DEG, sinLat: Math.sin(lat * DEG), cosLat: cos });
    }
  }
  return dots;
}

export default function Globe({
  markers,
  selectedId = null,
  onSelect,
  route,
  autoRotate = true,
  initialCenter = { lat: 24, lng: 28 },
  selectedZoom = 1.9,
  controls = true,
  labels = "active",
  className,
  ariaLabel,
}: GlobeProps) {
  const { c } = useI18n();
  const helpId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const markerRefs = useRef(new Map<string, HTMLButtonElement>());

  // Everything the render loop needs lives in refs so that React never re-renders per frame.
  const view = useRef<View>({ lng: initialCenter.lng, lat: initialCenter.lat, zoom: 1 });
  const api = useRef<{ flyTo: (target: Partial<View>, duration?: number) => void; nudge: (dLng: number, dLat: number) => void; zoomBy: (factor: number) => void; redraw: () => void } | null>(null);
  const latest = useRef({ markers, selectedId, route, autoRotate, initialCenter, selectedZoom });
  useEffect(() => {
    latest.current = { markers, selectedId, route, autoRotate, initialCenter, selectedZoom };
    api.current?.redraw();
  });

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const projection = geoOrthographic().clipAngle(90).precision(0.4);
    const path = geoPath(projection, ctx);
    const graticule = geoGraticule10();

    let land: GeoPermissibleObjects | null = null;
    let dots: Dot[] = [];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let disposed = false;
    let visible = true;
    let dragging = false;
    let lastInteraction = 0;
    let velocity = { lng: 0, lat: 0 };
    let fly: { from: View; to: View; start: number; duration: number } | null = null;
    let dirty = true;

    const radius = () => (Math.min(width, height) / 2) * 0.9 * view.current.zoom;

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, width < 640 ? 1.5 : 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      dirty = true;
      schedule();
    };

    /** Orthographic projection of a point given in degrees. z > 0 means the near hemisphere. */
    const project = (lngDeg: number, latDeg: number) => {
      const { lng, lat } = view.current;
      const l = (lngDeg - lng) * DEG;
      const p = latDeg * DEG;
      const p0 = lat * DEG;
      const cosP = Math.cos(p);
      const R = radius();
      return {
        x: width / 2 + R * cosP * Math.sin(l),
        y: height / 2 - R * (Math.cos(p0) * Math.sin(p) - Math.sin(p0) * cosP * Math.cos(l)),
        z: Math.sin(p0) * Math.sin(p) + Math.cos(p0) * cosP * Math.cos(l),
      };
    };

    const draw = () => {
      const { lng, lat, zoom } = view.current;
      const R = radius();
      const cx = width / 2;
      const cy = height / 2;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Atmosphere
      const halo = ctx.createRadialGradient(cx, cy, R * 0.96, cx, cy, R * 1.22);
      halo.addColorStop(0, "rgba(156,197,206,0.26)");
      halo.addColorStop(0.4, "rgba(200,166,106,0.08)");
      halo.addColorStop(1, "rgba(156,197,206,0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.22, 0, Math.PI * 2);
      ctx.fill();

      // Ocean sphere, lit from the upper left
      const ocean = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.05, cx, cy, R);
      ocean.addColorStop(0, "#2f5f50");
      ocean.addColorStop(0.55, "#183c32");
      ocean.addColorStop(1, "#0d221c");
      ctx.fillStyle = ocean;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      projection.translate([cx, cy]).scale(R).rotate([-lng, -lat]);

      // Graticule
      ctx.beginPath();
      path(graticule);
      ctx.strokeStyle = "rgba(200,166,106,0.16)";
      ctx.lineWidth = 0.6;
      ctx.stroke();

      if (land) {
        ctx.beginPath();
        path(land);
        ctx.fillStyle = "rgba(245,241,232,0.075)";
        ctx.fill();
        ctx.strokeStyle = "rgba(245,241,232,0.2)";
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }

      // Dot-matrix land
      const lng0 = lng * DEG;
      const sin0 = Math.sin(lat * DEG);
      const cos0 = Math.cos(lat * DEG);
      const size = clamp(R / 190, 1.1, 3.4);
      ctx.fillStyle = "rgba(240,232,214,0.92)";
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const l = d.lng - lng0;
        const cosL = Math.cos(l);
        const z = sin0 * d.sinLat + cos0 * d.cosLat * cosL;
        if (z <= 0.04) continue;
        const x = cx + R * d.cosLat * Math.sin(l);
        const y = cy - R * (cos0 * d.sinLat - sin0 * d.cosLat * cosL);
        if (x < -4 || y < -4 || x > width + 4 || y > height + 4) continue;
        const s = size * (0.35 + 0.65 * z);
        ctx.fillRect(x - s / 2, y - s / 2, s, s);
      }

      // Route arcs
      const stops = latest.current.route;
      if (stops && stops.length > 1) {
        const line: GeoPermissibleObjects = { type: "LineString", coordinates: stops.map((p) => [p.lng, p.lat]) };
        ctx.beginPath();
        path(line);
        ctx.strokeStyle = "rgba(217,130,105,0.35)";
        ctx.lineWidth = 5;
        ctx.stroke();
        ctx.beginPath();
        path(line);
        ctx.setLineDash([2, 6]);
        ctx.lineCap = "round";
        ctx.strokeStyle = "#f0c9a0";
        ctx.lineWidth = 1.8;
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Limb shading for depth
      const shade = ctx.createRadialGradient(cx, cy, R * 0.6, cx, cy, R);
      shade.addColorStop(0, "rgba(0,0,0,0)");
      shade.addColorStop(1, "rgba(4,12,9,0.5)");
      ctx.fillStyle = shade;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      // Markers (DOM)
      for (const marker of latest.current.markers) {
        const el = markerRefs.current.get(marker.id);
        if (!el) continue;
        const p = project(marker.coords.lng, marker.coords.lat);
        const shown = p.z > 0.08 && p.x > -20 && p.y > -20 && p.x < width + 20 && p.y < height + 20;
        el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0)`;
        el.style.opacity = shown ? String(Math.min(1, 0.35 + p.z)) : "0";
        el.style.pointerEvents = shown ? "auto" : "none";
        el.style.zIndex = marker.id === latest.current.selectedId ? "3" : "1";
        el.dataset.zoomed = zoom > 1.5 ? "true" : "false";
      }
    };

    const tick = (time: number) => {
      frame = 0;
      if (disposed) return;
      let moving = false;

      if (fly) {
        const t = clamp((time - fly.start) / fly.duration, 0, 1);
        const k = easeInOut(t);
        view.current = {
          lng: fly.from.lng + shortest(fly.from.lng, fly.to.lng) * k,
          lat: fly.from.lat + (fly.to.lat - fly.from.lat) * k,
          zoom: fly.from.zoom + (fly.to.zoom - fly.from.zoom) * k,
        };
        if (t >= 1) fly = null;
        moving = true;
      } else if (!dragging && (Math.abs(velocity.lng) > 0.01 || Math.abs(velocity.lat) > 0.01)) {
        view.current.lng += velocity.lng;
        view.current.lat = clamp(view.current.lat + velocity.lat, -MAX_LAT, MAX_LAT);
        velocity = { lng: velocity.lng * 0.94, lat: velocity.lat * 0.9 };
        moving = true;
      } else if (
        latest.current.autoRotate &&
        !reduceMotion &&
        !dragging &&
        !latest.current.selectedId &&
        visible &&
        time - lastInteraction > 2600
      ) {
        view.current.lng += 0.045;
        moving = true;
      }

      if (moving || dirty) {
        dirty = false;
        draw();
      }
      // Keep the loop alive only while something can still change.
      const idleSpin = latest.current.autoRotate && !reduceMotion && !latest.current.selectedId && visible;
      if (moving || dragging || idleSpin) schedule();
    };

    const schedule = () => {
      if (!frame && !disposed && !document.hidden) frame = requestAnimationFrame(tick);
    };

    const flyTo = (target: Partial<View>, duration = 1400) => {
      const to: View = {
        lng: target.lng ?? view.current.lng,
        lat: clamp(target.lat ?? view.current.lat, -MAX_LAT, MAX_LAT),
        zoom: clamp(target.zoom ?? view.current.zoom, MIN_ZOOM, MAX_ZOOM),
      };
      velocity = { lng: 0, lat: 0 };
      if (reduceMotion) {
        view.current = to;
        fly = null;
        dirty = true;
      } else {
        fly = { from: { ...view.current }, to, start: performance.now(), duration };
      }
      schedule();
    };

    api.current = {
      flyTo,
      nudge: (dLng, dLat) => {
        lastInteraction = performance.now();
        flyTo({ lng: view.current.lng + dLng, lat: view.current.lat + dLat }, 450);
      },
      zoomBy: (factor) => {
        lastInteraction = performance.now();
        flyTo({ zoom: view.current.zoom * factor }, 450);
      },
      redraw: () => {
        dirty = true;
        schedule();
      },
    };

    /* ── Pointer interaction ── */
    const pointers = new Map<number, { x: number; y: number }>();
    let pinchDistance = 0;

    const onPointerDown = (event: PointerEvent) => {
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      canvas.setPointerCapture(event.pointerId);
      dragging = true;
      fly = null;
      velocity = { lng: 0, lat: 0 };
      lastInteraction = performance.now();
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        pinchDistance = Math.hypot(a.x - b.x, a.y - b.y);
      }
      canvas.style.cursor = "grabbing";
      schedule();
    };

    const onPointerMove = (event: PointerEvent) => {
      const previous = pointers.get(event.pointerId);
      if (!previous) return;
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      lastInteraction = performance.now();

      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinchDistance > 0) view.current.zoom = clamp(view.current.zoom * (distance / pinchDistance), MIN_ZOOM, MAX_ZOOM);
        pinchDistance = distance;
        dirty = true;
        return;
      }

      const degPerPx = 180 / Math.PI / radius();
      const dLng = -(event.clientX - previous.x) * degPerPx;
      const dLat = (event.clientY - previous.y) * degPerPx;
      view.current.lng += dLng;
      view.current.lat = clamp(view.current.lat + dLat, -MAX_LAT, MAX_LAT);
      velocity = { lng: dLng, lat: dLat };
      dirty = true;
    };

    const onPointerUp = (event: PointerEvent) => {
      pointers.delete(event.pointerId);
      if (pointers.size < 2) pinchDistance = 0;
      if (pointers.size === 0) {
        dragging = false;
        canvas.style.cursor = "grab";
        if (reduceMotion) velocity = { lng: 0, lat: 0 };
      }
      lastInteraction = performance.now();
      schedule();
    };

    // Ctrl/⌘ + wheel (which is also what a trackpad pinch emits) zooms; a plain wheel scrolls the page.
    const onWheel = (event: WheelEvent) => {
      if (!event.ctrlKey && !event.metaKey) return;
      event.preventDefault();
      lastInteraction = performance.now();
      view.current.zoom = clamp(view.current.zoom * Math.exp(-event.deltaY * 0.01), MIN_ZOOM, MAX_ZOOM);
      dirty = true;
      schedule();
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    canvas.addEventListener("wheel", onWheel, { passive: false });

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(wrap);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
    });
    intersection.observe(wrap);
    const onVisibility = () => schedule();
    document.addEventListener("visibilitychange", onVisibility);

    // Land data is bundled locally and loaded on demand, off the critical path.
    import("world-atlas/land-110m.json").then((module) => {
      if (disposed) return;
      const topology = (module.default ?? module) as unknown as Topology;
      land = feature(topology, topology.objects.land) as GeoPermissibleObjects;
      dots = buildDots(land);
      dirty = true;
      schedule();
    });

    resize();

    return () => {
      disposed = true;
      api.current = null;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      canvas.removeEventListener("wheel", onWheel);
    };
  }, []);

  // Fly to the selected marker; return to the overview when selection clears.
  useEffect(() => {
    const selected = markers.find((m) => m.id === selectedId);
    if (selected) api.current?.flyTo({ lng: selected.coords.lng, lat: selected.coords.lat, zoom: selectedZoom });
    else if (selectedId === null) api.current?.flyTo({ zoom: 1 }, 1000);
    // Only react to the selection itself changing.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId]);

  // Frame the route when it changes.
  const routeKey = route?.map((p) => `${p.lat.toFixed(2)},${p.lng.toFixed(2)}`).join("|") ?? "";
  useEffect(() => {
    if (!route || !route.length || selectedId) return;
    const lat = route.reduce((a, p) => a + p.lat, 0) / route.length;
    // Average longitudes on the circle so routes across the antimeridian frame correctly.
    const x = route.reduce((a, p) => a + Math.cos(p.lng * DEG), 0);
    const y = route.reduce((a, p) => a + Math.sin(p.lng * DEG), 0);
    const lng = Math.atan2(y, x) / DEG;
    const spread = Math.max(...route.map((p) => Math.hypot(shortest(lng, p.lng) * Math.cos(lat * DEG), p.lat - lat)));
    const zoom = clamp(62 / Math.max(18, spread * 1.6), MIN_ZOOM, 3);
    api.current?.flyTo({ lng, lat, zoom });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeKey]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    const step = 14 / view.current.zoom;
    const moves: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] };
    if (event.key in moves) {
      event.preventDefault();
      api.current?.nudge(...moves[event.key]);
    } else if (event.key === "+" || event.key === "=") {
      event.preventDefault();
      api.current?.zoomBy(1.35);
    } else if (event.key === "-" || event.key === "_") {
      event.preventDefault();
      api.current?.zoomBy(1 / 1.35);
    }
  };

  const controlButton =
    "grid size-11 place-items-center border border-ivory/25 bg-ink/55 text-ivory backdrop-blur-md transition-colors hover:bg-ivory hover:text-ink";

  return (
    <div
      ref={wrapRef}
      role="group"
      tabIndex={0}
      aria-label={ariaLabel ?? c.map.globeLabel}
      aria-describedby={helpId}
      onKeyDown={onKeyDown}
      className={cn("relative isolate size-full select-none overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-accent", className)}
    >
      <p id={helpId} className="sr-only">
        {c.map.globeHelp}
      </p>
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full cursor-grab touch-pan-y" />

      <ul aria-label={c.map.listAlternative} className="contents">
        {markers.map((marker) => {
          const selected = marker.id === selectedId;
          return (
            <li key={marker.id} className="contents">
              <button
                type="button"
                ref={(el) => {
                  if (el) markerRefs.current.set(marker.id, el);
                  else markerRefs.current.delete(marker.id);
                }}
                aria-pressed={selected}
                aria-label={marker.label}
                onClick={() => onSelect?.(marker.id)}
                onFocus={(event) => {
                  // A marker on the far side becomes reachable: bring it round when focused by keyboard.
                  if (event.currentTarget.style.opacity === "0") api.current?.flyTo({ lng: marker.coords.lng, lat: marker.coords.lat }, 800);
                }}
                style={{ opacity: 0 }}
                className="group/marker absolute left-0 top-0 -ml-[22px] -mt-[22px] grid size-11 place-items-center rounded-full outline-none transition-opacity duration-300 will-change-transform"
              >
                {selected && <span aria-hidden className="absolute size-3 rounded-full bg-coral motion-safe:animate-[aurelia-pulse_1.8s_ease-out_infinite]" />}
                <span
                  aria-hidden
                  className={cn(
                    "relative grid place-items-center rounded-full border font-mono text-[0.625rem] font-medium leading-none transition-all duration-500 ease-expo group-focus-visible/marker:ring-2 group-focus-visible/marker:ring-ivory",
                    marker.badge ? "size-6" : "size-3 group-hover/marker:size-4",
                    selected ? "border-ivory bg-coral text-ink" : "border-ink/40 bg-ivory text-ink group-hover/marker:bg-coral",
                    selected && !marker.badge && "size-4",
                  )}
                >
                  {marker.badge}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute left-1/2 top-full -mt-1 -translate-x-1/2 whitespace-nowrap bg-ink/80 px-2 py-1 text-[0.6875rem] font-medium tracking-wide text-ivory backdrop-blur-sm transition-opacity duration-300",
                    labels === "always" || selected
                      ? "opacity-100"
                      : "opacity-0 group-hover/marker:opacity-100 group-focus-visible/marker:opacity-100 group-data-[zoomed=true]/marker:opacity-100",
                  )}
                >
                  {marker.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {controls && (
        <div className="absolute bottom-4 end-4 z-10 flex flex-col">
          <button type="button" className={controlButton} aria-label={c.map.zoomIn} onClick={() => api.current?.zoomBy(1.4)}>
            <Plus className="size-4" strokeWidth={1.5} />
          </button>
          <button type="button" className={cn(controlButton, "-mt-px")} aria-label={c.map.zoomOut} onClick={() => api.current?.zoomBy(1 / 1.4)}>
            <Minus className="size-4" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            className={cn(controlButton, "-mt-px")}
            aria-label={c.map.resetView}
            onClick={() => api.current?.flyTo({ lng: initialCenter.lng, lat: initialCenter.lat, zoom: 1 }, 1000)}
          >
            <RotateCcw className="size-4" strokeWidth={1.5} />
          </button>
        </div>
      )}
    </div>
  );
}
