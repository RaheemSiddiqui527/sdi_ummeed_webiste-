"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const MIN_VISIBLE_MS = 650;
const MAX_VISIBLE_MS = 1800;

export function PagePreloader() {
  const [visible, setVisible] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const startTime = performance.now();
    let hideTimer = null;
    let maxTimer = null;

    const finishLoading = () => {
      const elapsed = performance.now() - startTime;
      const minWait = shouldReduceMotion ? 200 : MIN_VISIBLE_MS;
      const remaining = Math.max(0, minWait - elapsed);
      hideTimer = window.setTimeout(() => setVisible(false), remaining);
    };

    if (document.readyState === "complete") {
      finishLoading();
    } else {
      window.addEventListener("load", finishLoading, { once: true });
    }

    maxTimer = window.setTimeout(() => setVisible(false), MAX_VISIBLE_MS);

    return () => {
      window.removeEventListener("load", finishLoading);
      if (hideTimer) window.clearTimeout(hideTimer);
      if (maxTimer) window.clearTimeout(maxTimer);
    };
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="sdi-preloader"
          role="status"
          aria-live="polite"
          aria-label="Loading SDI Ummeed"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: shouldReduceMotion ? 0.15 : 0.42,
              ease: [0.22, 1, 0.36, 1],
            },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white"
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.85, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center"
          >
            {/* Emblem with refined thin rotating ring */}
            <div className="relative flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-navy/10"
              />
              {!shouldReduceMotion && (
                <motion.svg
                  aria-hidden="true"
                  viewBox="0 0 120 120"
                  className="absolute inset-0 h-full w-full"
                  animate={{ rotate: 360 }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.5,
                    ease: "linear",
                  }}
                >
                  <circle
                    cx="60"
                    cy="60"
                    r="57"
                    fill="none"
                    stroke="url(#sdiLoaderGradient)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray="110 250"
                  />
                  <defs>
                    <linearGradient
                      id="sdiLoaderGradient"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#163A6E" />
                      <stop offset="60%" stopColor="#217A4B" />
                      <stop offset="100%" stopColor="#D4A12A" />
                    </linearGradient>
                  </defs>
                </motion.svg>
              )}

              <motion.div
                animate={
                  shouldReduceMotion
                    ? {}
                    : { scale: [0.97, 1.02, 0.97] }
                }
                transition={{
                  repeat: Infinity,
                  duration: 2.2,
                  ease: "easeInOut",
                }}
                className="relative flex h-20 w-20 items-center justify-center rounded-full bg-white p-2 shadow-soft sm:h-24 sm:w-24"
              >
                <Image
                  src="/images/sdi-emblem.png"
                  alt="SDI Ummeed Logo"
                  width={240}
                  height={254}
                  quality={100}
                  unoptimized
                  priority
                  className="h-full w-full object-contain"
                />
              </motion.div>
            </div>

            {/* Wordmark + tagline */}
            <div className="mt-5">
              <p className="text-lg font-extrabold tracking-tight text-navy sm:text-xl">
                SDI UMMEED
              </p>
              <p className="mt-1 text-xs font-medium tracking-wide text-ink-muted">
                Education &bull; Career &bull; Healthcare
              </p>
            </div>

            {/* Subtle horizontal progress sweep */}
            <div
              aria-hidden="true"
              className="mt-4 h-0.5 w-36 overflow-hidden rounded-full bg-navy/10"
            >
              {!shouldReduceMotion ? (
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "180%" }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.15,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full w-1/2 rounded-full bg-gradient-to-r from-navy via-emerald-brand to-gold"
                />
              ) : (
                <div className="h-full w-full bg-navy" />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
