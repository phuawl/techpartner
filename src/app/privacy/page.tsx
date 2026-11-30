import type { Metadata } from "next";
import { integrations, siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/page-hero";
import { Container } from "@/components/ui/primitives";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses and protects personal data submitted through this website.`,
  path: "/privacy",
});

/** Update this date whenever the policy changes. */
const LAST_UPDATED = "29 November 2026";

export default function PrivacyPage() {
  const { contact } = siteConfig;
  const analytics = integrations.analytics.provider;
  const scheduling = integrations.scheduling.url;
  const { legal } = siteConfig;

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy policy"
        intro={<p>How we handle the personal data you share with us through this website.</p>}
        crumbs={[{ name: "Privacy policy", path: "/privacy" }]}
      />
      <Container className="py-16 sm:py-20">
        <div className="prose-article max-w-3xl">
          <p className="text-sm text-ink-muted">Last updated: {LAST_UPDATED}</p>

          <p>
            {siteConfig.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is based in Singapore. We respect your privacy and
            handle personal data in line with Singapore&apos;s Personal Data Protection Act 2012 (PDPA) and other laws
            that apply to us. This policy explains what we collect through this website, why, and the choices you have.
          </p>
          {legal.registeredName && (
            <p>
              This website is operated by {legal.registeredName}
              {legal.registrationNumber ? ` (UEN ${legal.registrationNumber})` : ""}.
            </p>
          )}

          <h2>What we collect</h2>
          <ul>
            <li>
              <strong>Information you submit.</strong> When you use our enquiry form we collect your name, work email
              address, company name and message, and any optional details you choose to provide — your company website,
              job title, enquirer type, regional presence and technology category.
            </li>
            <li>
              <strong>Technical information.</strong> Our hosting provider may process standard request data such as IP
              address, browser type and pages requested, to deliver and secure the website.
            </li>
            {analytics && (
              <li>
                <strong>Analytics.</strong> We use{" "}
                {analytics === "plausible" ? "Plausible Analytics, a privacy-focused service that does not use cookies," : "Google Analytics 4"}{" "}
                to understand how the website is used in aggregate.
              </li>
            )}
          </ul>

          <h2>How we use it</h2>
          <ul>
            <li>To respond to your enquiry and arrange any discussion you request.</li>
            <li>To evaluate and discuss a potential engagement with your organisation.</li>
            <li>To keep a record of our business correspondence.</li>
            <li>To protect the website against spam and abuse.</li>
          </ul>
          <p>
            We do not sell your personal data, and we will not add you to marketing communications without your consent.
          </p>

          <h2>Who we share it with</h2>
          <p>
            We share personal data only with service providers that help us operate the website and handle enquiries —
            such as website hosting and email delivery — and only for those purposes.
            {scheduling && " If you book a call through our scheduling link, the booking is processed by the scheduling provider under its own privacy policy."} Some providers may process data outside Singapore; where they do, we take steps to ensure the data
            receives a standard of protection comparable to the PDPA. We may also disclose information where required
            by law.
          </p>

          <h2>How long we keep it</h2>
          <p>
            We keep enquiry information for as long as it is needed for the purposes above, including any resulting
            business relationship, and then delete or anonymise it.
          </p>

          <h2>Cookies</h2>
          <p>
            This website does not use advertising cookies.
            {analytics === "ga4"
              ? " Google Analytics sets cookies to distinguish visitors; you can block them through your browser settings."
              : " It does not set cookies for tracking purposes."}
          </p>

          <h2>Your rights</h2>
          <p>
            You may ask to access or correct the personal data we hold about you, or withdraw your consent to our use
            of it. Withdrawing consent may mean we are unable to continue a conversation or engagement with you.
          </p>

          <h2>Contact</h2>
          <p>
            For any privacy question or request,{" "}
            {contact.email ? (
              <>
                email <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </>
            ) : (
              <>
                use the <a href="/contact">enquiry form</a>
              </>
            )}
            . We will respond within a reasonable time.
          </p>

          <h2>Changes to this policy</h2>
          <p>We may update this policy from time to time. The date at the top of the page shows when it last changed.</p>
        </div>
      </Container>
    </>
  );
}
