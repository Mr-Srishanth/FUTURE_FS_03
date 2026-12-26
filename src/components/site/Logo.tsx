import { cn } from "@/lib/utils";

/** Typographic wordmark. `tone="light"` is for dark backgrounds. */
export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  const light = tone === "light";
  return (
    <span className={cn("inline-flex flex-col leading-none", className)}>
      <span
        className={cn(
          "font-serif text-[1.4rem] font-semibold tracking-tight",
          light ? "text-cream" : "text-primary",
        )}
      >
        Chai{" "}
        <span className={cn("italic", light ? "text-mustard" : "text-terracotta-deep")}>Point</span>
      </span>
      <span
        className={cn(
          "mt-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.34em]",
          light ? "text-cream/70" : "text-muted-foreground",
        )}
      >
        Cafe · Hyderabad
      </span>
    </span>
  );
}
