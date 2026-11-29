import { Check } from "lucide-react";
import { enquiryCta, primaryCta } from "@/content/navigation";
import { siteConfig } from "@/config/site";
import { ButtonLink, Container } from "@/components/ui/primitives";

const discussionPoints = [
  "Your product, current traction and regional ambitions",
  "Which markets and segments look most promising",
  "Whether — and how — we can help, stated candidly",
];

type Cta = { label: string; href: string };

const partnerPoints = [
  "Your customers, markets and technical capabilities",
  "The categories and vendors relevant to your practice",
  "How joint pipeline and rules of engagement would work",
];

export function CtaBand({
  title = "Ready to build your Southeast Asian business?",
  body = "Tell us about your technology and regional ambitions. We will give you a candid view of the opportunity — and whether we are the right partner to pursue it.",
  primary = primaryCta,
  secondary = enquiryCta,
  aside = "vendor",
}: {
  title?: string;
  body?: string;
  primary?: Cta;
  secondary?: Cta | null;
  aside?: "vendor" | "partner";
}) {
  const points = aside === "partner" ? partnerPoints : discussionPoints;
  return (
    <section aria-labelledby="cta-title" className="on-dark relative isolate overflow-hidden bg-midnight py-20 text-white sm:py-24">
      <div aria-hidden="true" className="bg-grid-dark mask-radial absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute -bottom-48 -left-24 -z-10 h-[520px] w-[520px] rounded-full bg-teal/10 blur-[120px]"
      />
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="label-mono mb-6 text-teal">{siteConfig.tagline}</p>
            <h2 id="cta-title" className="text-3xl leading-[1.1] font-bold sm:text-4xl lg:text-5xl">
              {title}
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">{body}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={primary.href} variant="primary">
                {primary.label}
              </ButtonLink>
              {secondary && (
                <ButtonLink href={secondary.href} variant="outline-dark" arrow={false}>
                  {secondary.label}
                </ButtonLink>
              )}
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-lg border border-white/10 bg-white/[0.04] p-7">
              <p className="label-mono text-teal">
                {aside === "partner" ? "Partner introduction" : "Complimentary · 30 minutes"}
              </p>
              <p className="mt-4 text-xl font-bold">
                {aside === "partner" ? "What we would like to understand" : "Introductory call"}
              </p>
              <ul className="mt-6 space-y-3.5">
                {points.map((point) => (
                  <li key={point} className="flex gap-3 text-[0.9375rem] leading-relaxed text-white/85">
                    <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-teal" />
                    {point}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-white/10 pt-5 text-sm text-mist">
                {aside === "partner"
                  ? "There is no fee to be considered as a partner."
                  : "No obligation. If we are not the right fit, we will say so."}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
