import Link from "next/link";
import { cacheLife } from "next/cache";
import { ArrowUpRight, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { primaryCta } from "@/content/navigation";
import { services, serviceHref } from "@/content/services";
import { launchProgramme } from "@/content/launch-programme";
import { technologyPillars, technologyHref } from "@/content/technology";
import { markets } from "@/content/markets";
import { Container } from "@/components/ui/primitives";
import { Logo } from "./logo";

async function getCopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="label-mono text-white/55">{title}</h2>
      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-[0.9375rem] text-mist transition-colors hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export async function SiteFooter() {
  const year = await getCopyrightYear();
  const { contact, legal, location } = siteConfig;

  return (
    <footer className="on-dark relative overflow-hidden bg-midnight-950 text-white">
      <div aria-hidden="true" className="bg-grid-dark pointer-events-none absolute inset-0 opacity-50 mask-fade-b" />
      <Container className="relative">
        <div className="grid gap-12 border-b border-white/10 py-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block rounded-sm" aria-label={`${siteConfig.name} — home`}>
              <Logo className="h-9" />
            </Link>
            <p className="label-mono mt-4 text-teal">{siteConfig.descriptor}</p>
            <p className="mt-6 max-w-sm text-lg leading-snug font-semibold text-white">{siteConfig.tagline}</p>
            <p className="mt-3 max-w-sm leading-relaxed text-mist">{siteConfig.positioning}</p>
            <p className="mt-6 flex items-center gap-2 text-sm text-white/75">
              <MapPin aria-hidden="true" className="size-4 text-teal" />
              {location.display}
            </p>
            {(contact.email || contact.phone || contact.linkedin) && (
              <ul className="mt-4 space-y-2 text-sm">
                {contact.email && (
                  <li>
                    <a href={`mailto:${contact.email}`} className="text-mist hover:text-white">
                      {contact.email}
                    </a>
                  </li>
                )}
                {contact.phone && (
                  <li>
                    <a href={`tel:${contact.phone.replace(/\s+/g, "")}`} className="text-mist hover:text-white">
                      {contact.phone}
                    </a>
                  </li>
                )}
                {contact.linkedin && (
                  <li>
                    <a
                      href={contact.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-mist hover:text-white"
                    >
                      LinkedIn
                      <ArrowUpRight aria-hidden="true" className="size-3.5" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                )}
              </ul>
            )}
            <Link
              href={primaryCta.href}
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-teal hover:underline"
            >
              {primaryCta.label}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            <FooterColumn
              title="Services"
              links={[
                { label: launchProgramme.name, href: launchProgramme.href },
                ...services.map((s) => ({ label: s.name, href: serviceHref(s.slug) })),
                { label: "All services", href: "/services" },
              ]}
            />
            <FooterColumn
              title="Technology focus"
              links={technologyPillars.map((c) => ({ label: c.name, href: technologyHref(c.id) }))}
            />
            <FooterColumn
              title="Markets"
              links={[
                ...markets.map((m) => ({ label: m.name, href: `/asia-pacific-markets#${m.slug}` })),
                { label: "How we prioritise", href: "/asia-pacific-markets#prioritisation" },
              ]}
            />
            <FooterColumn
              title="Company"
              links={[
                { label: "About", href: "/about" },
                { label: "Why us", href: "/why-us" },
                { label: "Insights", href: "/insights" },
                { label: "Sample deliverables", href: "/resources" },
                { label: "For regional partners", href: "/partners" },
                { label: "Contact", href: "/contact" },
              ]}
            />
          </div>
        </div>

        <div className="flex flex-col gap-4 py-8 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {legal.registeredName ?? siteConfig.name}
            {legal.registrationNumber && <> · UEN {legal.registrationNumber}</>} · Singapore
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className="hover:text-white">
                Privacy policy
              </Link>
            </li>
            <li>
              <a href="/sitemap.xml" className="hover:text-white">
                Sitemap
              </a>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
