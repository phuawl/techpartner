import type { Metadata } from "next";
import { ArrowUpRight, Check, MapPin } from "lucide-react";
import { integrations, siteConfig } from "@/config/site";
import { contactOptions } from "@/lib/contact-options";
import { deliveryStatus } from "@/lib/contact-delivery";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/page-hero";
import { ContactForm } from "@/components/forms/contact-form";
import { Container, ExternalButtonLink, Section } from "@/components/ui/primitives";

export const metadata: Metadata = buildMetadata({
  title: "Contact: Book an Introductory Call",
  description:
    "Book a complimentary introductory call with ASEAN Technology Partners about selling your enterprise technology in Southeast Asia — market launch, fractional sales leadership or channel development.",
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
    { title: "We reply by email", body: `${contact.responseTime}, to arrange a time.` },
    { title: "A 30-minute video call", body: "at a time that suits your time zone." },
    { title: "A short written proposal", body: "only if there is a clear fit." },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Book an introductory call."
        intro={
          <p>
            A complimentary 30-minute conversation about your technology, your regional ambitions and the commercial
            opportunity in Southeast Asia. No obligation — if we are not the right fit, we will say so.
          </p>
        }
        crumbs={[{ name: "Contact", path: "/contact" }]}
      >
        {scheduling.url && <ExternalButtonLink href={scheduling.url}>{scheduling.label}</ExternalButtonLink>}
      </PageHero>

      <Section tone="canvas" labelledBy="enquiry-title" className="!pt-14">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div id="enquiry" className="scroll-mt-24 lg:order-2 lg:col-span-7">
              <div className="rounded-lg border border-line bg-white p-6 sm:p-10">
                <h2 id="enquiry-title" className="text-2xl font-bold text-midnight sm:text-3xl">
                  Tell us about your plans
                </h2>
                <p className="mt-2 mb-8 leading-relaxed text-ink-muted">Four short fields. Takes about a minute.</p>
                <ContactForm
                  options={contactOptions}
                  deliveryStatus={deliveryStatus()}
                  contactEmail={contact.email}
                  responseTime={contact.responseTime}
                />
              </div>
            </div>

            <aside aria-label="About the call" className="space-y-8 lg:order-1 lg:col-span-5">
              {scheduling.url && (
                <div className="on-dark rounded-lg bg-midnight p-7 text-white">
                  <h2 className="text-lg font-bold">Prefer to pick a time?</h2>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-mist">
                    Book the 30-minute call directly in the calendar.
                  </p>
                  <ExternalButtonLink href={scheduling.url} className="mt-5 w-full">
                    {scheduling.label}
                  </ExternalButtonLink>
                </div>
              )}

              <div>
                <h2 className="label-mono text-teal-ink">What we will cover</h2>
                <ul className="mt-5 space-y-3">
                  {discussion.map((d) => (
                    <li key={d} className="flex gap-3 leading-relaxed text-ink">
                      <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-teal-ink" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-line pt-8">
                <h2 className="label-mono text-teal-ink">What happens next</h2>
                <ol className="mt-5 space-y-4">
                  {steps.map((s, i) => (
                    <li key={s.title} className="flex gap-4">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-line-strong font-mono text-xs text-teal-ink">
                        {i + 1}
                      </span>
                      <p className="leading-relaxed text-ink-muted">
                        <span className="font-semibold text-midnight">{s.title}</span> {s.body}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="border-t border-line pt-8">
                <h2 className="label-mono text-teal-ink">Location</h2>
                <p className="mt-4 flex items-center gap-2 text-ink">
                  <MapPin aria-hidden="true" className="size-4 text-teal-ink" />
                  {siteConfig.location.display}, working across time zones with vendors worldwide.
                </p>
                {(contact.email || contact.linkedin) && (
                  <ul className="mt-4 space-y-2">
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
          </div>
        </Container>
      </Section>
    </>
  );
}
