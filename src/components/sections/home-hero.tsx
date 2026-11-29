import { credentials } from "@/content/company";
import { primaryCta } from "@/content/navigation";
import { HeroNetworkMap } from "@/components/geo/hero-network-map";
import { Icon } from "@/components/ui/icon";
import { ButtonLink, Container } from "@/components/ui/primitives";

export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="on-dark relative isolate overflow-hidden bg-midnight text-white">
      <div aria-hidden="true" className="bg-grid-dark mask-radial absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute -top-40 right-[-10%] -z-10 h-[640px] w-[640px] rounded-full bg-teal/10 blur-[140px]"
      />

      <Container className="relative">
        <div className="grid items-center gap-y-10 pt-14 pb-12 sm:pt-20 lg:grid-cols-12 lg:gap-x-8 lg:pt-24 lg:pb-20">
          <div className="lg:col-span-6 xl:col-span-6">
            <p className="label-mono animate-rise flex items-center gap-3 text-teal">
              <span aria-hidden="true" className="h-px w-6 bg-teal" />
              Enterprise technology · Southeast Asia
            </p>
            <h1
              id="hero-title"
              className="animate-rise mt-7 text-[2.6rem] leading-[1.04] font-extrabold tracking-[-0.035em] [animation-delay:80ms] sm:text-6xl lg:text-[4.1rem]"
            >
              Your technology.
              <br />
              Southeast Asia.
              <br />
              <span className="text-teal">New growth.</span>
            </h1>
            <p className="animate-rise mt-7 max-w-xl text-lg leading-relaxed text-mist [animation-delay:160ms] sm:text-xl">
              We help ambitious enterprise technology companies enter, establish and accelerate their revenue growth
              across Southeast Asia through local market expertise, enterprise sales execution and channel
              development.
            </p>
            <div className="animate-rise mt-10 flex flex-col gap-3 [animation-delay:240ms] sm:flex-row">
              <ButtonLink href={primaryCta.href} variant="primary">
                {primaryCta.label}
              </ButtonLink>
              <ButtonLink href="/services" variant="outline-dark" arrow={false}>
                Explore our services
              </ButtonLink>
            </div>
          </div>

          <div className="relative lg:col-span-6 lg:-mr-4">
            <HeroNetworkMap className="h-auto w-full" />
          </div>
        </div>
      </Container>

      {/* Credibility strip */}
      <div className="relative border-t border-white/10 bg-midnight-950/60">
        <Container>
          <h2 className="sr-only">Company and founder credentials</h2>
          <ul className="grid divide-white/10 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x">
            {credentials.map((c, i) => (
              <li
                key={c.title}
                className={`flex items-start gap-4 py-6 lg:px-6 ${i === 0 ? "lg:pl-0" : ""} ${
                  i < 2 ? "border-b border-white/10 lg:border-b-0" : i === 2 ? "border-b border-white/10 sm:border-b-0" : ""
                }`}
              >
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
