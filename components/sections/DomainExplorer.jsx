"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Briefcase, CheckCircle2, GraduationCap, Heart } from "lucide-react";
import { DOMAINS } from "@/lib/data/siteContent";
import { cn } from "@/lib/utils";

const ICONS = {
  education: GraduationCap,
  career: Briefcase,
  healthcare: Heart,
};

const TAB_STYLES = {
  education: "text-navy",
  career: "text-emerald-dark",
  healthcare: "text-gold-dark",
};

export function DomainExplorer() {
  const [activeId, setActiveId] = useState(DOMAINS[0].id);
  const activeDomain = DOMAINS.find((d) => d.id === activeId) || DOMAINS[0];
  const ActiveIcon = ICONS[activeDomain.id] || GraduationCap;

  return (
    <div className="space-y-8">
      {/* Interactive Tab Bar */}
      <div
        role="tablist"
        aria-label="SDI Ummeed Core Domains"
        className="mx-auto flex w-full max-w-3xl flex-col gap-2 rounded-2xl border border-surface-border bg-white p-2 shadow-soft sm:flex-row"
      >
        {DOMAINS.map((domain) => {
          const Icon = ICONS[domain.id] || GraduationCap;
          const isActive = domain.id === activeId;
          return (
            <button
              key={domain.id}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => setActiveId(domain.id)}
              className={cn(
                "relative flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors",
                isActive ? TAB_STYLES[domain.id] : "text-ink-muted hover:text-navy"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="domain-active-tab"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-navy-soft/80 ring-1 ring-navy/10"
                />
              )}
              <Icon className="relative z-10 h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="relative z-10 truncate">
                {domain.id === "career" ? "Career & Skills" : domain.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Animated Domain Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeDomain.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          role="tabpanel"
          className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-surface-border bg-white p-6 shadow-card sm:p-10 lg:grid-cols-12"
        >
          <div className="space-y-5 lg:col-span-6">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-soft text-navy">
              <ActiveIcon className="h-5 w-5" aria-hidden="true" />
            </div>

            <h3 className="text-2xl font-bold text-navy sm:text-3xl">
              {activeDomain.title}
            </h3>

            <p className="text-base leading-relaxed text-ink-subtle">
              {activeDomain.description}
            </p>

            <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
              {activeDomain.programs.map((prog) => (
                <div
                  key={prog.title}
                  className="flex items-start gap-2.5 rounded-xl border border-surface-border bg-surface-paper p-3.5"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-brand"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-navy">{prog.title}</p>
                    <p className="mt-0.5 line-clamp-2 text-xs text-ink-muted">
                      {prog.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href={`/domains#${activeDomain.id}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-navy transition hover:text-emerald-brand"
              >
                Explore all {activeDomain.title.toLowerCase()} programs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-surface-border bg-surface-paper">
              <Image
                src={activeDomain.image}
                alt={activeDomain.imageAlt}
                fill
                quality={95}
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
