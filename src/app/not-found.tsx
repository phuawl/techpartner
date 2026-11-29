import type { Metadata } from "next";
import Link from "next/link";
import { mainNav } from "@/content/navigation";
import { ButtonLink, Container } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="on-dark relative isolate overflow-hidden bg-midnight text-white">
      <div aria-hidden="true" className="bg-grid-dark mask-radial absolute inset-0 -z-10" />
      <Container className="py-28 sm:py-36">
        <p className="label-mono text-teal">404 · Off the map</p>
        <h1 id="nf-title" className="mt-6 max-w-2xl text-4xl leading-tight font-extrabold sm:text-5xl">
          We could not find that page.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">
          It may have moved, or the link may be incorrect. These pages may help:
        </p>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
          {mainNav
            .filter((i) => i.href !== "/")
            .map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="font-semibold text-white/85 underline-offset-4 hover:text-white hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
        </ul>
        <ButtonLink href="/" className="mt-12">
          Back to the homepage
        </ButtonLink>
      </Container>
    </section>
  );
}
