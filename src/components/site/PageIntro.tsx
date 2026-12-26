import type { ReactNode } from "react";

interface PageIntroProps {
  label: string;
  title: string;
  children?: ReactNode;
}

/** Shared top-of-page heading block for the inner pages. */
export function PageIntro({ label, title, children }: PageIntroProps) {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 pb-12 pt-12 lg:px-8 lg:pb-16 lg:pt-20">
        <p className="animate-rise text-xs font-semibold uppercase tracking-[0.22em] text-terracotta-deep">
          {label}
        </p>
        <h1
          className="animate-rise mt-4 max-w-3xl text-balance text-4xl font-medium leading-[1.08] text-primary sm:text-5xl lg:text-6xl"
          style={{ animationDelay: "80ms" }}
        >
          {title}
        </h1>
        {children ? (
          <div
            className="animate-rise mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}
