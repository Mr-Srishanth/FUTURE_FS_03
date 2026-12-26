import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import cuttingChai from "@/assets/cutting-chai.jpg";
import heroPhoto from "@/assets/hero.jpg";
import iraniChai from "@/assets/irani-chai.jpg";
import samosa from "@/assets/samosa.jpg";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { buttonVariants } from "@/components/ui/button";
import { CONTACT, formatPrice } from "@/lib/site";
import { cn } from "@/lib/utils";

// No og:image here: the photos are bundled files, so hosting supplies the share preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Chai Point Cafe | Good Chai. Good Conversations." },
      {
        name: "description",
        content:
          "Your everyday chai spot in Hyderabad. Cutting chai, Irani chai, samosas and more at pocket-friendly prices. Order on WhatsApp.",
      },
      { property: "og:title", content: "Chai Point Cafe | Good Chai. Good Conversations." },
      {
        property: "og:description",
        content:
          "Your everyday chai spot in Hyderabad. Cutting chai, Irani chai, samosas and more at pocket-friendly prices.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const FAVOURITES = [
  {
    name: "Cutting Chai",
    price: 20,
    photo: cuttingChai,
    alt: "Two small glasses of cutting chai on a steel tray",
    text: "Half a glass, full flavour. Strong, milky and gone in four sips.",
  },
  {
    name: "Irani Chai",
    price: 35,
    photo: iraniChai,
    alt: "A cup of creamy Irani chai with Osmania biscuits",
    text: "Slow-brewed and creamy, the way Hyderabad likes it.",
  },
  {
    name: "Samosa",
    price: 25,
    photo: samosa,
    alt: "Crisp golden samosas with green chutney",
    text: "Crisp outside, spiced potato inside, best eaten hot.",
  },
] as const;

const REASONS = [
  {
    title: "Freshly Prepared",
    text: "Chai is brewed in small batches through the day, and snacks come out warm.",
  },
  {
    title: "Pocket Friendly",
    text: "A cup of chai starts at ₹20, so stopping by never needs a second thought.",
  },
  {
    title: "A Place to Relax",
    text: "Pull up a chair, take your time and let the conversation run long.",
  },
] as const;

function HomePage() {
  return (
    <>
      {/* Hero: one full screen on phones, two columns on larger screens */}
      <section className="mx-auto flex h-[calc(100svh-4rem)] min-h-[33rem] max-w-6xl flex-col gap-6 px-5 pb-5 pt-8 lg:grid lg:h-auto lg:min-h-0 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:px-8 lg:py-20">
        <div className="shrink-0">
          <p className="animate-rise text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-terracotta-deep sm:text-xs">
            Your everyday chai spot in Hyderabad
          </p>
          <h1
            className="animate-rise mt-4 text-[2.6rem] font-medium leading-[1.02] text-primary sm:text-6xl lg:text-7xl"
            style={{ animationDelay: "80ms" }}
          >
            Good Chai.
            <br />
            <span className="italic text-terracotta-deep">Good Conversations.</span>
          </h1>
          <p
            className="animate-rise mt-4 max-w-md text-base leading-relaxed text-muted-foreground lg:mt-6 lg:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            Hot chai, fresh snacks and an easy corner to sit in, right in the neighbourhood.
          </p>
          <div
            className="animate-rise mt-6 flex flex-wrap gap-3 lg:mt-9"
            style={{ animationDelay: "240ms" }}
          >
            <Link
              to="/menu"
              className={cn(buttonVariants({ variant: "cta", size: "pill" }), "px-5 sm:px-6")}
            >
              Explore Menu
            </Link>
            <WhatsAppLink variant="ctaOutline" className="px-5 sm:px-6" />
          </div>
        </div>

        <div
          className="animate-rise relative min-h-0 flex-1 lg:aspect-[4/5] lg:max-h-[38rem] lg:flex-none lg:justify-self-end"
          style={{ animationDelay: "200ms" }}
        >
          <div className="absolute inset-0 overflow-hidden rounded-t-[12rem] rounded-b-3xl border border-border bg-muted lg:rounded-t-[20rem]">
            <img
              src={heroPhoto}
              alt="A glass of hot chai and a plate of samosas on a wooden cafe table"
              width={1152}
              height={1440}
              fetchPriority="high"
              className="size-full object-cover"
            />
          </div>
          <p className="absolute bottom-4 left-4 rounded-full bg-card px-4 py-2 text-sm font-medium text-primary shadow-soft">
            Cutting Chai from <span className="font-serif text-base">{formatPrice(20)}</span>
          </p>
        </div>
      </section>

      {/* Favourites */}
      <section aria-labelledby="favourites-title" className="border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-24">
          <div className="reveal flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-terracotta-deep">
                Regulars order these
              </p>
              <h2
                id="favourites-title"
                className="mt-3 text-3xl font-medium text-primary sm:text-4xl lg:text-5xl"
              >
                Cafe Favourites
              </h2>
            </div>
            <Link
              to="/menu"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              See the full menu
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {FAVOURITES.map((item) => (
              <li
                key={item.name}
                className="reveal group overflow-hidden rounded-3xl border border-border bg-card"
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={item.photo}
                    alt={item.alt}
                    width={1200}
                    height={900}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-2xl font-medium text-primary">{item.name}</h3>
                    <p className="shrink-0 rounded-full bg-accent px-3 py-1 font-serif text-lg font-medium text-accent-foreground">
                      {formatPrice(item.price)}
                    </p>
                  </div>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why us */}
      <section aria-labelledby="why-title" className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-24">
          <h2 id="why-title" className="reveal max-w-xl text-3xl font-medium sm:text-4xl lg:text-5xl">
            Why people keep <span className="italic text-mustard">coming back</span>
          </h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {REASONS.map((reason, index) => (
              <li key={reason.title} className="reveal border-t border-cream/25 pt-6">
                <p aria-hidden="true" className="font-serif text-lg italic text-mustard">
                  0{index + 1}
                </p>
                <h3 className="mt-3 text-2xl font-medium">{reason.title}</h3>
                <p className="mt-3 leading-relaxed text-cream/80">{reason.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Visit */}
      <section aria-labelledby="visit-title">
        <div className="reveal mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-[1.2fr_1fr] md:items-center lg:px-8 lg:py-24">
          <div>
            <h2 id="visit-title" className="text-3xl font-medium text-primary sm:text-4xl">
              Drop by for a cup
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
              We are in {CONTACT.area}, open every day from {CONTACT.hours}. Walk in, or message
              us your order and pick it up hot.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link to="/contact" className={buttonVariants({ variant: "ctaOutline", size: "pill" })}>
              Contact & Hours
            </Link>
            <Link to="/about" className={buttonVariants({ variant: "cta", size: "pill" })}>
              See the Gallery
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
