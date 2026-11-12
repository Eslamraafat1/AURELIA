import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "outline" | "ghost" | "light" | "light-outline" | "accent";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "group/btn label-caps relative inline-flex shrink-0 items-center justify-center gap-3 whitespace-nowrap transition-[background-color,color,border-color,opacity] duration-500 ease-expo disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary text-on-primary hover:bg-accent hover:text-ink",
  accent: "bg-coral text-ink hover:bg-ivory",
  outline: "border border-line-strong text-fg hover:border-fg hover:bg-fg hover:text-bg",
  ghost: "text-fg hover:text-accent-text",
  light: "bg-ivory text-ink hover:bg-coral",
  "light-outline": "border border-ivory/45 text-ivory hover:border-ivory hover:bg-ivory hover:text-ink",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-10 px-4",
  md: "h-12 px-6",
  lg: "h-14 px-8",
};

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Show the trailing arrow that nudges forward on hover (mirrors in RTL). */
  arrow?: boolean;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}

function Inner({ arrow, icon, children }: Pick<CommonProps, "arrow" | "icon" | "children">) {
  return (
    <>
      {icon}
      <span>{children}</span>
      {arrow && (
        <span aria-hidden className="flip-rtl inline-flex">
          <ArrowRight className="size-4 transition-transform duration-500 ease-expo group-hover/btn:translate-x-1.5" strokeWidth={1.5} />
        </span>
      )}
    </>
  );
}

const classes = ({ variant = "primary", size = "md", className }: Pick<CommonProps, "variant" | "size" | "className">) =>
  cn(base, variants[variant], variant === "ghost" ? "h-auto px-0" : sizes[size], className);

export function Button({ variant, size, arrow, icon, className, children, type = "button", ...rest }: CommonProps & Omit<ComponentProps<"button">, "children">) {
  return (
    <button type={type} className={classes({ variant, size, className })} {...rest}>
      <Inner arrow={arrow} icon={icon}>
        {children}
      </Inner>
    </button>
  );
}

export function ButtonLink({ variant, size, arrow, icon, className, children, ...rest }: CommonProps & Omit<ComponentProps<typeof Link>, "children">) {
  return (
    <Link className={classes({ variant, size, className })} {...rest}>
      <Inner arrow={arrow} icon={icon}>
        {children}
      </Inner>
    </Link>
  );
}

/** Understated text link with a drawing underline and optional arrow. */
export function TextLink({ arrow = true, className, children, ...rest }: { arrow?: boolean; className?: string; children: ReactNode } & Omit<ComponentProps<typeof Link>, "children">) {
  return (
    <Link className={cn("group/btn label-caps inline-flex items-center gap-2.5 py-1", className)} {...rest}>
      <span className="link-line pb-1">{children}</span>
      {arrow && (
        <span aria-hidden className="flip-rtl inline-flex">
          <ArrowRight className="size-4 transition-transform duration-500 ease-expo group-hover/btn:translate-x-1.5" strokeWidth={1.5} />
        </span>
      )}
    </Link>
  );
}
