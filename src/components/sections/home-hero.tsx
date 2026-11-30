import { primaryCta } from "@/content/navigation";
import { Icon, type IconName } from "@/components/ui/icon";
import { launchProgramme } from "@/content/launch-programme";
import { HeroNetworkMap } from "@/components/geo/hero-network-map";
import { ButtonLink, Container } from "@/components/ui/primitives";

const proofPoints = ["Singapore-based", "Senior-level sales leadership", "Full-cycle enterprise sales"];

const strip: { icon: IconName; title: string; detail: string }[] = [
  { icon: "pin", title: "Singapore-based", detail: "Regional commercial focus across Asia-Pacific" },
  { icon: "clock", title: "~14 years in enterprise sales", detail: "Individual enterprise technology sales experience, with an engineering background" },
  { icon: "cpu", title: "Technology specialists", detail: "Deep infrastructure software focus, with an engineering background" },
  { icon: "layers", title: "Full-cycle sales", detail: "From market validation to pipeline, partners and revenue" },
];

export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="on-dark relative isolate overflow-hidden bg-midnight text-white">
      <div aria-hidden="true" className="bg-grid-dark mask-radial absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute -top-40 right-[-10%] -z-10 h-[640px] w-[640px] rounded-full bg-teal/10 blur-[140px]"
      />

      <Container className="relative">
        <div className="grid items-center gap-y-12 pt-14 pb-16 sm:pt-20 lg:grid-cols-12 lg:gap-x-10 lg:pt-24 lg:pb-24">
          <div className="lg:col-span-6">
            <p className="label-mono animate-rise flex items-center gap-3 text-teal">
              <span aria-hidden="true" className="h-px w-6 bg-teal" />
              Enterprise technology · Asia-Pacific
            </p>
            <h1
              id="hero-title"
              className="animate-rise mt-7 text-[2.5rem] leading-[1.05] font-extrabold tracking-[-0.035em] [animation-delay:80ms] sm:text-[3.4rem] xl:text-[3.6rem]"
            >
              Build your Asia‑Pacific revenue engine.{" "}
              <span className="text-teal">Before building your regional office.</span>
            </h1>
            <p className="animate-rise mt-7 max-w-2xl text-lg leading-relaxed text-mist [animation-delay:160ms] sm:text-xl">
              We help global cybersecurity, cloud infrastructure, DevOps and AI software companies enter new
              markets, win enterprise customers and build sales channels across Asia-Pacific.
            </p>
            <ul
              aria-label="At a glance"
              className="animate-rise mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.9375rem] text-white/80 [animation-delay:200ms]"
            >
              {proofPoints.map((p, i) => (
                <li key={p} className="flex items-center gap-3">
                  {i > 0 && <span aria-hidden="true" className="size-1 rotate-45 bg-teal" />}
                  {p}
                </li>
              ))}
            </ul>
            <div className="animate-rise mt-10 flex flex-col gap-3 [animation-delay:240ms] sm:flex-row">
              <ButtonLink href={primaryCta.href} variant="primary">
                {primaryCta.label}
              </ButtonLink>
              <ButtonLink href={launchProgramme.href} variant="outline-dark" arrow={false}>
                See the 90-day launch programme
              </ButtonLink>
            </div>
          </div>

          <div className="relative lg:col-span-6 lg:-mr-6">
            <HeroNetworkMap className="h-auto w-full" />
            <ul
              aria-label="Map legend"
              className="mt-3 grid gap-x-5 gap-y-2 font-mono text-[0.6875rem] tracking-[0.1em] text-white/70 uppercase sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3"
            >
              <li className="flex items-center gap-2.5">
                <span aria-hidden="true" className="size-3 shrink-0 rounded-full border-[1.5px] border-teal bg-midnight" />
                Initial focus
              </li>
              <li className="flex items-center gap-2.5">
                <span aria-hidden="true" className="size-3 shrink-0 rounded-full border border-teal/50 bg-midnight" />
                Selective
              </li>
              <li className="flex items-center gap-2.5">
                <span aria-hidden="true" className="size-3 shrink-0 rounded-full border border-dashed border-white/50 bg-midnight" />
                Partner-led, future
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* Institutional credentials strip */}
      <div className="relative border-t border-white/10 bg-midnight-950/60">
        <Container>
          <h2 className="sr-only">Company at a glance</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-white/10">
            {strip.map((c, i) => (
              <li key={c.title} className={`flex items-start gap-4 border-b border-white/10 py-6 last:border-b-0 lg:border-b-0 lg:px-6 ${i === 0 ? "lg:pl-0" : ""}`}>
                <Icon name={c.icon} className="mt-0.5 size-5 shrink-0 text-teal" />
                <div>
                  <p className="font-semibold text-white">{c.title}</p>
                  <p className="mt-1 text-sm leading-snug text-mist">{c.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
