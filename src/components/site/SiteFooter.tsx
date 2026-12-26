import { Link } from "@tanstack/react-router";

import { CONTACT, NAV_LINKS } from "@/lib/site";

import { Logo } from "./Logo";
import { WhatsAppLink } from "./WhatsAppLink";

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/75">
            Your everyday chai spot in Hyderabad. Good chai, simple snacks and a table that is
            yours for as long as the conversation lasts.
          </p>
          <WhatsAppLink variant="ctaLight" size="pill-sm" className="mt-6" />
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-mustard">
            Hours
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-cream/85">
            {CONTACT.days}
            <br />
            {CONTACT.hours}
          </p>
        </div>

        <div>
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-mustard">
            Find us
          </h2>
          <address className="mt-4 text-sm not-italic leading-relaxed text-cream/85">
            {CONTACT.area}
            <br />
            {CONTACT.phone}
            <br />
            <span className="break-all">{CONTACT.email}</span>
          </address>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-mustard">
            Explore
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-cream/85 underline-offset-4 transition-colors hover:text-mustard hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-cream/15">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs leading-relaxed text-cream/65 lg:px-8">
          Chai Point Cafe is a fictional cafe. This website is a student internship project
          (Future Interns, Task 3) and all contact details shown are samples.
        </p>
      </div>
    </footer>
  );
}
