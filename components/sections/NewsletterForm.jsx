"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setStatus("error");
      setFeedback("Please enter your email address.");
      return;
    }

    setStatus("loading");
    setFeedback("");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website }),
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Unable to subscribe right now.");
      }
      setStatus("success");
      setFeedback(result.message || "Thank you for subscribing.");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setFeedback(err.message || "Unable to subscribe right now.");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-1 overflow-hidden rounded-2xl border border-surface-border bg-white shadow-card lg:grid-cols-12"
    >
      {/* Left Royal Blue Info Panel */}
      <div className="flex flex-col justify-between bg-navy p-8 text-white sm:p-10 lg:col-span-7">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-gold">
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Community Updates</span>
          </div>
          <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
            Receive New Guides &amp; Program Updates
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
            Subscribe to hear when new career guidance PDFs, educational
            seminars, or community healthcare initiatives are announced.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-xs font-medium text-gold">
          <span>• Career Handbooks</span>
          <span>• Seminar Schedules</span>
          <span>• Community Drives</span>
        </div>
      </div>

      {/* Right Subscription Form */}
      <div className="flex flex-col justify-center bg-white p-8 sm:p-10 lg:col-span-5">
        {status === "success" ? (
          <div className="rounded-xl border border-emerald-brand/25 bg-emerald-soft p-5 text-emerald-dark">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-brand" />
              <div>
                <p className="font-semibold">Subscribed</p>
                <p className="mt-1 text-sm">{feedback}</p>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            <div>
              <label
                htmlFor="newsletter-email"
                className="block text-sm font-semibold text-navy"
              >
                Email Address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 h-12 w-full rounded-xl border border-surface-border bg-surface-paper px-4 text-sm text-ink placeholder:text-slate-400 focus:border-emerald-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-brand/20"
              />
            </div>

            <div className="absolute -left-[9999px]" aria-hidden="true">
              <input
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <Button
              type="submit"
              variant="green"
              size="lg"
              disabled={status === "loading"}
              className="w-full"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Subscribing...
                </>
              ) : (
                "Subscribe for Updates"
              )}
            </Button>

            {status === "error" && feedback && (
              <p role="alert" className="text-sm text-red-600">
                {feedback}
              </p>
            )}

            <p className="text-xs text-ink-muted">
              Used strictly for SDI Ummeed announcements. No spam.
            </p>
          </form>
        )}
      </div>
    </motion.div>
  );
}
