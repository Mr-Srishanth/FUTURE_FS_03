import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { EnquiryForm } from "@/components/site/EnquiryForm";
import { PageIntro } from "@/components/site/PageIntro";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { CONTACT } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Chai Point Cafe" },
      {
        name: "description",
        content:
          "Find Chai Point Cafe in Saroor Nagar, Hyderabad. Open every day, 8 AM to 10 PM. Send an enquiry or order on WhatsApp.",
      },
      { property: "og:title", content: "Contact | Chai Point Cafe" },
      {
        property: "og:description",
        content: "Saroor Nagar, Hyderabad. Open every day, 8 AM to 10 PM.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const DETAILS = [
  { icon: MapPin, label: "Address", value: CONTACT.area },
  { icon: Phone, label: "Phone", value: CONTACT.phone },
  { icon: Mail, label: "Email", value: CONTACT.email },
  { icon: Clock, label: "Hours", value: `${CONTACT.days}, ${CONTACT.hours}` },
] as const;

function ContactPage() {
  return (
    <>
      <PageIntro label="Contact" title="Come say hello.">
        <p>Questions, bulk orders or feedback: we would love to hear from you.</p>
      </PageIntro>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:px-8 lg:py-20">
        <section aria-labelledby="details-title" className="reveal">
          <h2 id="details-title" className="text-3xl font-medium text-primary">
            Visit or call
          </h2>
          <p className="mt-3 inline-flex rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-accent-foreground">
            Sample details only
          </p>
          <dl className="mt-7 divide-y divide-border border-y border-border">
            {DETAILS.map(({ icon: Icon, label, value }) => (
              <div key={label} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 py-4">
                <Icon aria-hidden="true" className="mt-0.5 size-5 text-terracotta" />
                <div className="min-w-0">
                  <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    {label}
                  </dt>
                  <dd className="mt-1 break-words text-lg text-foreground">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Chai Point Cafe is a fictional cafe, so the phone number, email and WhatsApp number
            here are placeholders.
          </p>
          <WhatsAppLink className="mt-6" />
        </section>

        <EnquiryForm />
      </div>
    </>
  );
}
