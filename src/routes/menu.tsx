import { createFileRoute } from "@tanstack/react-router";

import { PageIntro } from "@/components/site/PageIntro";
import { PriceRow } from "@/components/site/PriceRow";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { MENU } from "@/lib/menu";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu | Chai Point Cafe" },
      {
        name: "description",
        content:
          "Chai and tea, coffee, quick bites and combos at Chai Point Cafe, Hyderabad. Cutting chai from ₹20.",
      },
      { property: "og:title", content: "Menu | Chai Point Cafe" },
      {
        property: "og:description",
        content: "Chai and tea, coffee, quick bites and combos. Cutting chai from ₹20.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  return (
    <>
      <PageIntro label="The menu" title="Simple things, made well.">
        <p>All prices are in rupees. Message us your order and it will be ready when you arrive.</p>
        <WhatsAppLink className="mt-6" />
      </PageIntro>

      <nav
        aria-label="Menu categories"
        className="sticky top-16 z-30 border-b border-border bg-background/95"
      >
        <ul className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-5 py-3 lg:px-8">
          {MENU.map((category) => (
            <li key={category.id} className="shrink-0">
              <a
                href={`#${category.id}`}
                className="inline-flex h-9 items-center rounded-full border border-border bg-card px-4 text-sm font-medium text-primary transition-colors hover:border-primary hover:bg-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              >
                {category.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-12 md:grid-cols-2 lg:gap-8 lg:px-8 lg:py-16">
        {MENU.map((category) => (
          <section
            key={category.id}
            id={category.id}
            aria-labelledby={`${category.id}-title`}
            className="reveal scroll-mt-36 rounded-3xl border border-border bg-card p-6 sm:p-8"
          >
            <h2 id={`${category.id}-title`} className="text-3xl font-medium text-primary">
              {category.title}
            </h2>
            <p className="mt-1.5 text-sm italic text-muted-foreground">{category.note}</p>
            <ul className="mt-5 border-t border-border pt-3">
              {category.items.map((item) => (
                <PriceRow key={item.name} name={item.name} price={item.price} />
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section aria-labelledby="order-title" className="bg-primary text-primary-foreground">
        <div className="reveal mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-14 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <h2 id="order-title" className="text-3xl font-medium sm:text-4xl">
              Know what you want?
            </h2>
            <p className="mt-3 max-w-md leading-relaxed text-cream/80">
              Send us your order on WhatsApp and pick it up hot. No app, no fuss.
            </p>
          </div>
          <WhatsAppLink variant="ctaLight" />
        </div>
      </section>
    </>
  );
}
