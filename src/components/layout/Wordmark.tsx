import { cn } from "@/lib/utils";

/** The AURELIA® wordmark. Always Latin, always letter-spaced — in both languages. */
export function Wordmark({ className, registered = true }: { className?: string; registered?: boolean }) {
  return (
    <span data-latin dir="ltr" className={cn("inline-flex items-start text-[1.375rem] leading-none tracking-[0.34em]", className)}>
      AURELIA
      {registered && <sup className="-ms-[0.2em] mt-[0.1em] font-sans text-[0.4em] tracking-normal">®</sup>}
    </span>
  );
}
