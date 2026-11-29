import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services, serviceHref, type Service } from "@/content/services";
import { Icon } from "@/components/ui/icon";
import { Container, MarkerList, Section, SectionHeading } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const dark = service.flagship;
  return (
    <article
      className={cn(
        "group relative flex flex-col rounded-lg border p-8 sm:p-9",
        dark
          ? "on-dark border-navy-700 bg-midnight text-white shadow-xl shadow-midnight/15 lg:-my-6 lg:py-14"
          : "border-line bg-white",
      )}
    >
      {dark && (
        <>
          <div aria-hidden="true" className="bg-grid-dark mask-fade-b absolute inset-0 rounded-lg opacity-70" />
          <span aria-hidden="true" className="absolute inset-x-8 top-0 h-0.5 bg-teal sm:inset-x-9" />
        </>
      )}
      <div className="relative flex items-center justify-between">
        <span className={cn("label-mono", dark ? "text-teal" : "text-ink-muted")}>
          {String(index + 1).padStart(2, "0")} {dark && "· Flagship service"}
        </span>
        <Icon name={service.icon} className={cn("size-7", dark ? "text-teal" : "text-teal-ink")} />
      </div>
      <h3 className={cn("relative mt-8 text-2xl font-bold", dark ? "text-white" : "text-midnight")}>
        <Link href={serviceHref(service.slug)} className="after:absolute after:inset-0 after:rounded-lg">
          {service.name}
        </Link>
      </h3>
      <p className={cn("relative mt-4 leading-relaxed", dark ? "text-mist" : "text-ink-muted")}>{service.summary}</p>

      <div className={cn("relative mt-7 border-t pt-6", dark ? "border-white/10" : "border-line")}>
        <p className={cn("label-mono mb-4", dark ? "text-white/60" : "text-ink-muted")}>Includes</p>
        <MarkerList items={service.highlights} dark={dark} className={cn("text-[0.9375rem]", dark && "text-white/90")} />
      </div>

      <div className={cn("relative mt-7 rounded-md p-4 text-[0.9375rem] leading-relaxed", dark ? "bg-white/[0.06]" : "bg-canvas")}>
        <span className={cn("font-semibold", dark ? "text-teal" : "text-teal-ink")}>Outcome: </span>
        <span className={dark ? "text-white/85" : "text-ink"}>{service.outcome}</span>
      </div>

      <span
        className={cn(
          "relative mt-auto flex items-center gap-1.5 pt-8 text-sm font-semibold",
          dark ? "text-teal" : "text-teal-ink",
        )}
        aria-hidden="true"
      >
        Explore {service.shortName}
        <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      </span>
    </article>
  );
}

export function ServicesOverviewSection({
  title = "From market opportunity to commercial execution.",
  eyebrow = "Services",
  intro = "Three engagements that can be used independently or in sequence — from testing whether the market is ready, to building pipeline and closing business, to developing the partners who extend your reach.",
}: {
  title?: string;
  eyebrow?: string;
  intro?: string;
}) {
  return (
    <Section tone="canvas" labelledBy="services-title">
      <Container>
        <SectionHeading id="services-title" eyebrow={eyebrow} title={title} intro={intro} />
        <div className="mt-16 grid gap-6 lg:grid-cols-3 lg:items-stretch lg:gap-5">
          {services.map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
