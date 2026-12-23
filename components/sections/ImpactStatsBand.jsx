"use client";

import { CountUpNumber, Reveal, StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";
import { IMPACT_STATS } from "@/lib/data/siteContent";

export function ImpactStatsBand() {
  return (
    <section className="bg-navy py-16 text-white sm:py-20">
      <div className="container-page">
        <Reveal className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Our Footprint
          </p>
          <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            Community Impact Since 2014
          </h2>
        </Reveal>

        <StaggerGroup className="grid grid-cols-2 gap-5 lg:grid-cols-4 lg:gap-8">
          {IMPACT_STATS.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="rounded-2xl border border-white/15 bg-white/5 p-6 text-center backdrop-blur-sm transition hover:bg-white/10">
                <div className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  <CountUpNumber value={stat.number} />
                </div>
                <div className="mt-2 text-sm font-medium text-gold">
                  {stat.label}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
