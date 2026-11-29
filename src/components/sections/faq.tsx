import { Plus } from "lucide-react";
import type { Faq } from "@/content/services";
import { JsonLd } from "@/components/seo/json-ld";
import { faqSchema } from "@/lib/structured-data";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";

/** Native <details> accordion: keyboard and screen-reader accessible without JavaScript. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {faqs.map((faq) => (
        <details key={faq.question} className="group">
          <summary className="flex items-start justify-between gap-6 py-6 text-left text-lg font-semibold text-midnight transition-colors hover:text-teal-ink">
            <h3 className="text-[1.0625rem] leading-snug font-semibold sm:text-lg">{faq.question}</h3>
            <Plus
              aria-hidden="true"
              className="mt-0.5 size-5 shrink-0 text-teal-ink transition-transform duration-200 group-open:rotate-45"
            />
          </summary>
          <p className="max-w-3xl pb-7 leading-relaxed text-ink-muted">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function FaqSection({
  faqs,
  title = "Frequently asked questions",
  eyebrow = "FAQ",
  tone = "white",
  withSchema = true,
}: {
  faqs: Faq[];
  title?: string;
  eyebrow?: string;
  tone?: "white" | "canvas";
  withSchema?: boolean;
}) {
  return (
    <Section tone={tone} labelledBy="faq-title">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <SectionHeading
            id="faq-title"
            eyebrow={eyebrow}
            title={title}
            intro="Straight answers about how we work. If your question is not covered here, ask us directly."
            className="lg:col-span-4"
          />
          <div className="lg:col-span-8">
            <FaqList faqs={faqs} />
          </div>
        </div>
      </Container>
      {withSchema && <JsonLd data={faqSchema(faqs)} />}
    </Section>
  );
}
