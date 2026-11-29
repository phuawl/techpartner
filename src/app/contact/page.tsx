import type { Metadata } from "next";
import { ArrowUpRight, Check, MapPin } from "lucide-react";
import { integrations, siteConfig } from "@/config/site";
import { contactOptions } from "@/lib/contact-options";
import { isDeliveryConfigured } from "@/lib/contact-delivery";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/page-hero";
import { ContactForm } from "@/components/forms/contact-form";
import { Container, ExternalButtonLink, Section } from "@/components/ui/primitives";

export const metadata: Metadata = buildMetadata({
  title: "Contact: Discuss Your ASEAN Expansion",
  description:
    "Book a complimentary 30-minute ASEAN expansion discussion with ASEAN Technology Partners, or send an enquiry about market validation, fractional sales leadership or channel development in Southeast Asia.",
  path: "/contact",
});

const discussion = [
  "Your product, positioning and current traction",
  "Your regional ambitions, timeline and constraints",
  "Which markets and segments look most promising",
  "Whether — and how — we can help, stated candidly",
];

export default function ContactPage() {
  const { contact } = siteConfig;
  const scheduling = integrations.scheduling;
  const steps = [
    { title: "We review your enquiry", body: `and reply by email ${contact.responseTime}.` },
    { title: "A 30-minute discussion", body: "by video call, at a time that suits your time zone." },
    { title: "A short written proposal", body: "if there is a clear fit — scoped to your objectives." },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Discuss your ASEAN expansion."
        intro={
          <p>
            Book a complimentary 30-minute discussion about your technology, your regional ambitions and the commercial
            opportunities that may be available across Southeast Asia. No obligation — if we are not the right fit, we
            will tell you.
          </p>
        }
        crumbs={[{ name: "Contact", path: "/contact" }]}
      >
        {scheduling.url && (
          <ExternalButtonLink href={scheduling.url}>{scheduling.label}</ExternalButtonLink>
        )}
      </PageHero>

      <Section tone="canvas" labelledBy="enquiry-title" className="!pt-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <aside aria-label="About the discussion" className="space-y-6 lg:col-span-4">
              <div className="rounded-lg border border-line bg-white p-7">
                <h2 className="text-lg font-bold text-midnight">What we will cover</h2>
                <ul className="mt-5 space-y-3">
                  {discussion.map((d) => (
                    <li key={d} className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink">
                      <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-teal-ink" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-line bg-white p-7">
                <h2 className="text-lg font-bold text-midnight">What happens next</h2>
                <ol className="mt-5 space-y-5">
                  {steps.map((s, i) => (
                    <li key={s.title} className="flex gap-4">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-line-strong font-mono text-sm text-teal-ink">
                        {i + 1}
                      </span>
                      <p className="text-[0.9375rem] leading-relaxed text-ink-muted">
                        <span className="font-semibold text-midnight">{s.title}</span> {s.body}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              {scheduling.url && (
                <div className="on-dark rounded-lg bg-midnight p-7 text-white">
                  <h2 className="text-lg font-bold">Prefer to choose a time?</h2>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-mist">
                    Book the 30-minute discussion directly in our calendar.
                  </p>
                  <ExternalButtonLink href={scheduling.url} className="mt-5 w-full">
                    {scheduling.label}
                  </ExternalButtonLink>
                </div>
              )}

              <div className="rounded-lg border border-line bg-white p-7">
                <h2 className="text-lg font-bold text-midnight">Location</h2>
                <p className="mt-3 flex items-center gap-2 text-[0.9375rem] text-ink">
                  <MapPin aria-hidden="true" className="size-4 text-teal-ink" />
                  {siteConfig.location.display}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Working with vendors in the United States, Europe, Israel, Australia and beyond, across time zones.
                </p>
                {(contact.email || contact.linkedin) && (
                  <ul className="mt-4 space-y-2 border-t border-line pt-4 text-[0.9375rem]">
                    {contact.email && (
                      <li>
                        <a href={`mailto:${contact.email}`} className="font-semibold text-teal-ink hover:underline">
                          {contact.email}
                        </a>
                      </li>
                    )}
                    {contact.linkedin && (
                      <li>
                        <a
                          href={contact.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-teal-ink hover:underline"
                        >
                          LinkedIn
                          <ArrowUpRight aria-hidden="true" className="size-4" />
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      </li>
                    )}
                  </ul>
                )}
              </div>
            </aside>

            <div id="enquiry" className="scroll-mt-24 lg:col-span-8">
              <div className="rounded-lg border border-line bg-white p-6 sm:p-10">
                <h2 id="enquiry-title" className="text-2xl font-bold text-midnight sm:text-3xl">
                  Send us an enquiry
                </h2>
                <p className="mt-3 mb-10 leading-relaxed text-ink-muted">
                  Tell us a little about your company and what you are looking for. Only four fields are required.
                </p>
                <ContactForm
                  options={contactOptions}
                  deliveryConfigured={isDeliveryConfigured()}
                  contactEmail={contact.email}
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
