import { createFileRoute, Link } from "@tanstack/react-router";

import bunMaska from "@/assets/bun-maska.jpg";
import cuttingChai from "@/assets/cutting-chai.jpg";
import filterCoffee from "@/assets/filter-coffee.jpg";
import heroPhoto from "@/assets/hero.jpg";
import interior from "@/assets/interior.jpg";
import iraniChai from "@/assets/irani-chai.jpg";
import pouring from "@/assets/pouring.jpg";
import samosa from "@/assets/samosa.jpg";
import { PageIntro } from "@/components/site/PageIntro";
import { buttonVariants } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Gallery & About | Chai Point Cafe" },
      {
        name: "description",
        content:
          "The story behind Chai Point Cafe, a neighbourhood chai spot in Hyderabad, and a look inside the cafe.",
      },
      { property: "og:title", content: "Gallery & About | Chai Point Cafe" },
      {
        property: "og:description",
        content: "A little more than just chai: our story and a look inside the cafe.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const GALLERY = [
  { src: interior, w: 1200, h: 800, alt: "Wooden tables and cane chairs inside the cafe, open to the street" },
  { src: pouring, w: 1152, h: 1440, alt: "Chai being poured from a steel kettle into a row of glasses" },
  { src: cuttingChai, w: 1200, h: 900, alt: "Two glasses of cutting chai on a steel tray" },
  { src: samosa, w: 1200, h: 900, alt: "A plate of crisp samosas with green chutney" },
  { src: heroPhoto, w: 1152, h: 1440, alt: "A glass of chai and samosas on a table by the window" },
  { src: iraniChai, w: 1200, h: 900, alt: "Irani chai in a white cup with Osmania biscuits" },
  { src: bunMaska, w: 1200, h: 900, alt: "Bun maska with a generous layer of butter, served with chai" },
  { src: filterCoffee, w: 1200, h: 900, alt: "Frothy filter coffee in a steel tumbler and davara" },
] as const;

function AboutPage() {
  return (
    <>
      <PageIntro label="About the cafe" title="A Little More Than Just Chai">
        <p>
          Chai Point Cafe is a small neighbourhood spot built around a simple idea: a good cup of
          chai should be easy to find, easy to afford and worth sitting down for.
        </p>
      </PageIntro>

      <section aria-labelledby="story-title">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-2 md:items-center lg:gap-16 lg:px-8 lg:py-20">
          <div className="reveal overflow-hidden rounded-t-[14rem] rounded-b-3xl border border-border bg-muted">
            <img
              src={pouring}
              alt="Chai being poured from a steel kettle into a row of glasses"
              width={1152}
              height={1440}
              fetchPriority="high"
              className="aspect-[4/5] size-full object-cover"
            />
          </div>
          <div className="reveal">
            <h2 id="story-title" className="text-3xl font-medium text-primary sm:text-4xl">
              Our story
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                In Hyderabad, chai is rarely just a drink. It is the break between classes, the
                excuse to meet a friend, the pause before heading home. We wanted a place that
                treats that small ritual with care.
              </p>
              <p>
                So we keep things simple. Chai is brewed fresh through the day, the snacks are the
                ones you already love, and the prices stay friendly enough for an everyday visit.
              </p>
              <p>
                Come alone with a book, bring the whole gang, or just stop for a quick cutting on
                your way past. There is always a seat, and nobody will hurry you out of it.
              </p>
            </div>
            <Link to="/menu" className={`${buttonVariants({ variant: "cta", size: "pill" })} mt-8`}>
              Explore Menu
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="gallery-title" className="border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8 lg:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-terracotta-deep">
            A look inside
          </p>
          <h2 id="gallery-title" className="mt-3 text-3xl font-medium text-primary sm:text-4xl lg:text-5xl">
            Gallery
          </h2>
          <ul className="mt-10 columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
            {GALLERY.map((photo) => (
              <li
                key={photo.alt}
                className="mb-3 break-inside-avoid overflow-hidden rounded-2xl border border-border bg-muted sm:mb-4"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.w}
                  height={photo.h}
                  loading="lazy"
                  className="h-auto w-full transition-transform duration-700 hover:scale-[1.03]"
                />
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">
            Photos are illustrative images created for this student project.
          </p>
        </div>
      </section>
    </>
  );
}
