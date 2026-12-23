"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { JOURNEY_MILESTONES } from "@/lib/data/siteContent";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1];

export function JourneySection({
  surface = "white",
  title = "Our Journey Since 2014",
  description = "How a shared vision evolved into a registered foundation serving across India.",
}) {
  const isWhite = surface === "white";
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      className={cn(
        "border-y border-surface-border py-20 sm:py-24",
        isWhite ? "bg-white" : "bg-surface-paper"
      )}
    >
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <SectionHeader title={title} description={description} />
        </motion.div>

        <div ref={containerRef} className="relative mt-14">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-3.5 top-4 w-0.5 bg-surface-border md:left-1/2 md:-translate-x-1/2"
          />
          {/* Scroll-driven animated progress spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY }}
            className="absolute bottom-4 left-3.5 top-4 w-0.5 origin-top bg-gradient-to-b from-navy via-emerald-brand to-gold md:left-1/2 md:-translate-x-1/2"
          />

          <ol className="space-y-8 md:space-y-10">
            {JOURNEY_MILESTONES.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.li
                  key={item.year}
                  initial={{ opacity: 0, y: 20, x: isLeft ? -12 : 12 }}
                  whileInView={{ opacity: 1, y: 0, x: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="relative grid grid-cols-1 items-center md:grid-cols-2"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute left-3.5 top-6 z-10 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-white shadow-sm md:left-1/2 md:top-1/2 md:-translate-y-1/2",
                      isLeft ? "bg-navy" : "bg-emerald-brand"
                    )}
                  />

                  <div
                    className={cn(
                      "pl-10 md:pl-0",
                      isLeft ? "md:col-start-1 md:pr-10" : "md:col-start-2 md:pl-10"
                    )}
                  >
                    <motion.article
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.2 }}
                      className="rounded-xl border border-surface-border bg-white p-6 shadow-soft transition-shadow hover:border-navy/30 hover:shadow-card"
                    >
                      <span
                        className={cn(
                          "inline-block rounded-md px-2.5 py-1 text-xs font-bold tracking-wide",
                          isLeft
                            ? "bg-navy-soft text-navy"
                            : "bg-emerald-soft text-emerald-dark"
                        )}
                      >
                        {item.year}
                      </span>
                      <h3 className="mt-3 text-lg font-bold text-navy sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted sm:text-base">
                        {item.description}
                      </p>
                    </motion.article>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
