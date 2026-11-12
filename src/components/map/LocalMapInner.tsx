"use client";

/**
 * Street-level map for points of interest, property locations and day routes.
 *
 * Live tiles: MapLibre GL with OpenFreeMap vector styles (free, no API key, OpenStreetMap data).
 * If the tiles cannot be loaded (offline, blocked, WebGL unavailable) the component switches to an
 * honest, clearly labelled schematic drawn from the very same coordinates — never a fake map image.
 */
import "maplibre-gl/dist/maplibre-gl.css";
import type { Map as MapLibreMap, Marker } from "maplibre-gl";
import { useEffect, useMemo, useRef, useState } from "react";
import { useI18n } from "@/i18n";
import type { GeoPoint } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useTheme } from "@/store/ui";

export interface MapPoint {
  id: string;
  name: string;
  coords: GeoPoint;
  /** Short text inside the pin (e.g. "1"). */
  badge?: string;
}

export interface LocalMapProps {
  points: MapPoint[];
  /** Used when there is a single point or none. */
  center?: GeoPoint;
  zoom?: number;
  activeId?: string | null;
  onSelect?: (id: string) => void;
  /** Join the points, in order, with a line. */
  route?: boolean;
  className?: string;
  label?: string;
}

const STYLE = {
  light: "https://tiles.openfreemap.org/styles/positron",
  dark: "https://tiles.openfreemap.org/styles/dark",
} as const;

const RTL_PLUGIN = "https://unpkg.com/@mapbox/mapbox-gl-rtl-text@0.3.0/dist/mapbox-gl-rtl-text.js";
const LOAD_TIMEOUT = 9000;

const pinClass = (active: boolean, hasBadge: boolean) =>
  cn(
    "grid place-items-center rounded-full border-2 font-mono text-[11px] font-medium leading-none shadow-lg transition-[width,height,background-color] duration-300 cursor-pointer",
    hasBadge ? "size-7" : "size-4",
    active ? "border-ivory bg-coral text-ink scale-125" : "border-ivory bg-forest text-ivory",
  );

export default function LocalMapInner({ points, center, zoom = 12, activeId = null, onSelect, route = false, className, label }: LocalMapProps) {
  const { c, locale } = useI18n();
  const theme = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const markersRef = useRef(new Map<string, { marker: Marker; el: HTMLButtonElement }>());
  const onSelectRef = useRef(onSelect);
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">("loading");

  useEffect(() => {
    onSelectRef.current = onSelect;
  });

  const pointsKey = points.map((p) => `${p.id}:${p.coords.lat.toFixed(4)},${p.coords.lng.toFixed(4)}:${p.badge ?? ""}`).join("|");
  const fallbackCenter = center ?? points[0]?.coords ?? { lat: 0, lng: 0 };

  // Create the map once.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let cancelled = false;
    let timeout = 0;

    import("maplibre-gl")
      .then((maplibre) => {
        if (cancelled) return;
        try {
          if (maplibre.getRTLTextPluginStatus() === "unavailable") void maplibre.setRTLTextPlugin(RTL_PLUGIN, true);
        } catch {
          /* Arabic labels will still render, only unshaped — not fatal. */
        }
        const map = new maplibre.Map({
          container,
          style: STYLE[document.documentElement.dataset.theme === "dark" ? "dark" : "light"],
          center: [fallbackCenter.lng, fallbackCenter.lat],
          zoom,
          attributionControl: { compact: true },
          // Page scroll is never trapped: zooming needs Ctrl/⌘ + wheel or two fingers.
          cooperativeGestures: true,
        });
        mapRef.current = map;
        map.addControl(new maplibre.NavigationControl({ showCompass: false }), locale === "ar" ? "top-left" : "top-right");

        timeout = window.setTimeout(() => {
          if (!cancelled && !map.loaded()) setStatus("fallback");
        }, LOAD_TIMEOUT);

        map.once("load", () => {
          if (cancelled) return;
          window.clearTimeout(timeout);
          setStatus("ready");
        });
        map.on("error", (event) => {
          // A failing style or tile source before first load means no usable base map.
          if (!cancelled && !map.loaded() && /style|fetch|load/i.test(String(event.error?.message ?? ""))) {
            window.clearTimeout(timeout);
            setStatus("fallback");
          }
        });
      })
      .catch(() => {
        if (!cancelled) setStatus("fallback");
      });

    const markers = markersRef.current;
    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      markers.forEach(({ marker }) => marker.remove());
      markers.clear();
      mapRef.current?.remove();
      mapRef.current = null;
    };
    // The map instance is created once; later prop changes are applied by the effects below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Follow the theme.
  useEffect(() => {
    const map = mapRef.current;
    if (map && status === "ready") map.setStyle(STYLE[theme]);
  }, [theme, status]);

  // Sync markers, route and framing with the points.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || status !== "ready") return;
    let cancelled = false;

    import("maplibre-gl").then((maplibre) => {
      if (cancelled) return;
      const markers = markersRef.current;
      markers.forEach(({ marker }) => marker.remove());
      markers.clear();

      for (const point of points) {
        const el = document.createElement("button");
        el.type = "button";
        el.setAttribute("aria-label", point.name);
        el.title = point.name;
        // MapLibre owns the button's own classes (positioning), so the visible pin is a child.
        el.className = "grid size-9 place-items-center bg-transparent";
        const pin = document.createElement("span");
        pin.textContent = point.badge ?? "";
        pin.className = pinClass(false, !!point.badge);
        el.appendChild(pin);
        el.addEventListener("click", (event) => {
          event.stopPropagation();
          onSelectRef.current?.(point.id);
        });
        const marker = new maplibre.Marker({ element: el }).setLngLat([point.coords.lng, point.coords.lat]).addTo(map);
        markers.set(point.id, { marker, el });
      }

      const drawRoute = () => {
        const data = { type: "Feature" as const, properties: {}, geometry: { type: "LineString" as const, coordinates: points.map((p) => [p.coords.lng, p.coords.lat]) } };
        const source = map.getSource("aurelia-route") as { setData?: (d: unknown) => void } | undefined;
        if (!route || points.length < 2) {
          if (map.getLayer("aurelia-route")) map.removeLayer("aurelia-route");
          if (source) map.removeSource("aurelia-route");
          return;
        }
        if (source?.setData) source.setData(data);
        else {
          map.addSource("aurelia-route", { type: "geojson", data });
          map.addLayer({ id: "aurelia-route", type: "line", source: "aurelia-route", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#d98269", "line-width": 2.5, "line-dasharray": [0.5, 2] } });
        }
      };
      if (map.isStyleLoaded()) drawRoute();
      else map.once("styledata", drawRoute);

      if (points.length > 1) {
        const bounds = new maplibre.LngLatBounds();
        points.forEach((p) => bounds.extend([p.coords.lng, p.coords.lat]));
        map.fitBounds(bounds, { padding: 64, maxZoom: 14, duration: 900 });
      } else if (points.length === 1) {
        map.easeTo({ center: [points[0].coords.lng, points[0].coords.lat], zoom, duration: 900 });
      }
    });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pointsKey, route, status, theme]);

  // Highlight and gently centre the active point.
  useEffect(() => {
    markersRef.current.forEach(({ el }, id) => {
      const point = points.find((p) => p.id === id);
      if (el.firstElementChild) el.firstElementChild.className = pinClass(id === activeId, !!point?.badge);
      el.setAttribute("aria-pressed", String(id === activeId));
      el.style.zIndex = id === activeId ? "2" : "1";
    });
    const active = points.find((p) => p.id === activeId);
    const map = mapRef.current;
    if (active && map && status === "ready") map.easeTo({ center: [active.coords.lng, active.coords.lat], duration: 700 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId, status, pointsKey]);

  return (
    <div className={cn("relative isolate size-full overflow-hidden bg-surface", className)} role="group" aria-label={label ?? c.map.mapLabel}>
      <div ref={containerRef} className={cn("absolute inset-0", status === "fallback" && "invisible")} />
      {status === "loading" && (
        <div className="absolute inset-0 grid place-items-center bg-surface">
          <span className="meta text-muted motion-safe:animate-pulse">{c.labels.loading}…</span>
        </div>
      )}
      {status === "fallback" && <SchematicMap points={points} activeId={activeId} onSelect={onSelect} route={route} />}
    </div>
  );
}

/** To-scale plot of the points (equirectangular around their centre) for when tiles are unavailable. */
function SchematicMap({ points, activeId, onSelect, route }: Pick<LocalMapProps, "points" | "activeId" | "onSelect" | "route">) {
  const { c } = useI18n();
  const plotted = useMemo(() => {
    if (!points.length) return [];
    const lat0 = points.reduce((a, p) => a + p.coords.lat, 0) / points.length;
    const k = Math.cos((lat0 * Math.PI) / 180);
    const xs = points.map((p) => p.coords.lng * k);
    const ys = points.map((p) => p.coords.lat);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    const span = Math.max(maxX - minX, maxY - minY, 0.002);
    return points.map((p, i) => ({
      ...p,
      // Centre the cloud of points in a 100 × 100 box with a 16-unit margin.
      x: 50 + ((xs[i] - (minX + maxX) / 2) / span) * 68,
      y: 50 - ((ys[i] - (minY + maxY) / 2) / span) * 68,
    }));
  }, [points]);

  return (
    <div className="absolute inset-0 bg-surface">
      <div aria-hidden className="absolute inset-0 opacity-60 [background-image:linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:2.5rem_2.5rem]" />
      {route && plotted.length > 1 && (
        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
          <polyline points={plotted.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke="var(--accent)" strokeWidth="0.5" strokeDasharray="0.6 1.4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
      )}
      <ul className="contents">
        {plotted.map((p) => (
          <li key={p.id} className="contents">
            <button
              type="button"
              aria-pressed={p.id === activeId}
              onClick={() => onSelect?.(p.id)}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              className="group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5"
            >
              <span className={pinClass(p.id === activeId, !!p.badge)}>{p.badge}</span>
              <span className={cn("meta max-w-36 truncate bg-bg/85 px-1.5 py-0.5", p.id === activeId ? "text-fg" : "text-muted group-hover:text-fg")}>{p.name}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="meta absolute inset-x-3 bottom-3 border border-line bg-bg/90 p-2.5 text-muted">
        <span className="text-fg">{c.map.fallbackTitle}.</span> {c.map.fallbackNote}
      </p>
    </div>
  );
}
