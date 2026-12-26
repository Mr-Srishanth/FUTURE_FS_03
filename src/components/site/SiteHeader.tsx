import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { NAV_LINKS } from "@/lib/site";

import { Logo } from "./Logo";
import { WhatsAppLink } from "./WhatsAppLink";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 lg:px-8">
        <Link
          to="/"
          aria-label="Chai Point Cafe, home"
          onClick={() => setOpen(false)}
          className="shrink-0 rounded-md focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  activeOptions={{ exact: true }}
                  className="relative py-2 text-sm font-medium text-foreground/75 transition-colors hover:text-primary after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-terracotta after:transition-transform after:duration-300 hover:after:scale-x-100 data-[status=active]:text-primary data-[status=active]:after:scale-x-100"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <WhatsAppLink size="pill-sm">
            <span className="sm:hidden">Order</span>
            <span className="hidden sm:inline">Order on WhatsApp</span>
          </WhatsAppLink>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-10 items-center justify-center rounded-full border border-border text-primary transition-colors hover:bg-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="animate-rise border-t border-border bg-background md:hidden"
        >
          <ul className="mx-auto max-w-6xl px-5 py-3">
            {NAV_LINKS.map((item) => (
              <li key={item.to} className="border-b border-border/70 last:border-b-0">
                <Link
                  to={item.to}
                  activeOptions={{ exact: true }}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-3.5 font-serif text-xl text-foreground data-[status=active]:text-terracotta-deep"
                >
                  {item.label}
                  <span aria-hidden="true" className="text-sm text-muted-foreground">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mx-auto max-w-6xl px-5 pb-5">
            <WhatsAppLink className="w-full" />
          </div>
        </nav>
      ) : null}
    </header>
  );
}
