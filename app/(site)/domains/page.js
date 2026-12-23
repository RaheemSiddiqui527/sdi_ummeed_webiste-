import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  HeroReveal,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { OpenRegistrationButton } from "@/components/sections/OpenRegistrationButton";
import { DOMAINS } from "@/lib/data/siteContent";

export const metadata = {
  title: "Our Domains",
  description:
    "Explore SDI Ummeed's three core domains: Education, Professional Development & Career Guidance, and Community Healthcare.",
  alternates: { canonical: "/domains" },
};

export default function DomainsPage() {
  return (
    <>
      <section className="border-b border-surface-border bg-white py-16 sm:py-24">
        <div className="container-page">
          <HeroReveal className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-semibold tracking-tight text-navy sm:text-5xl">
              Our Domains
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
              Transforming lives through education, professional growth, and community
              healthcare.
            </p>
          </HeroReveal>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {DOMAINS.map((d) => (
              <a
                key={d.id}
                href={`#${d.id}`}
                className="rounded-full border border-surface-border bg-surface-paper px-4 py-2 text-sm font-medium text-navy transition hover:border-emerald-brand"
              >
                {d.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="divide-y divide-surface-border">
        {DOMAINS.map((domain, idx) => {
          const reverse = idx % 2 === 1;
          const isPaper = idx % 2 === 0;
          return (
            <section
              key={domain.id}
              id={domain.id}
              className={`scroll-mt-24 py-16 sm:py-24 ${
                isPaper ? "bg-surface-paper" : "bg-white"
              }`}
            >
              <div className="container-page space-y-14">
                <Reveal className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
                  <div
                    className={`space-y-4 lg:col-span-6 ${
                      reverse ? "lg:order-2" : ""
                    }`}
                  >
                    <h2 className="text-3xl font-semibold text-navy sm:text-4xl">
                      {domain.title}
                    </h2>
                    <p className="text-base leading-relaxed text-ink-subtle sm:text-lg">
                      {domain.description}
                    </p>
                    <blockquote className="border-l-2 border-emerald-brand pl-4 text-sm italic text-ink-muted sm:text-base">
                      {domain.quote}
                    </blockquote>
                  </div>

                  <div className={`lg:col-span-6 ${reverse ? "lg:order-1" : ""}`}>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white">
                      <Image
                        src={domain.image}
                        alt={domain.imageAlt}
                        fill
                        quality={95}
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </Reveal>

                <StaggerGroup className="grid grid-cols-1 gap-x-10 gap-y-8 border-t border-surface-border pt-10 md:grid-cols-2">
                  {domain.programs.map((prog) => (
                    <StaggerItem key={prog.title}>
                      <div>
                        <h3 className="text-lg font-semibold text-navy">
                          {prog.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-muted sm:text-base">
                          {prog.description}
                        </p>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </div>
            </section>
          );
        })}
      </div>

      <section className="border-t border-surface-border bg-white py-16 sm:py-24">
        <div className="container-page text-center">
          <Reveal className="mx-auto max-w-2xl space-y-5">
            <h2 className="text-2xl font-semibold text-navy sm:text-4xl">
              Want to get involved?
            </h2>
            <p className="text-base text-ink-muted">
              Invite our team to your institution, volunteer as a mentor or doctor, or
              register for student guidance.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <OpenRegistrationButton size="lg">
                Register Now
              </OpenRegistrationButton>
              <Button href="/contact" variant="outline" size="lg">
                Contact Our Team
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
