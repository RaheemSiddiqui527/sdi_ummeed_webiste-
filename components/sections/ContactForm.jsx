"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { contactSchema, inquiryTopics } from "@/lib/validations/contact";

const inputCls =
  "mt-1.5 w-full rounded-lg border border-surface-border bg-white px-4 py-2.5 text-sm text-ink placeholder:text-slate-400 transition focus:border-emerald-brand focus:outline-none focus:ring-2 focus:ring-emerald-brand/20";

export function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      city: "",
      topic: inquiryTopics[0],
      message: "",
      website: "",
    },
  });

  const onSubmit = async (values) => {
    setStatus("submitting");
    setServerError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Unable to send your message right now.");
      }
      setStatus("success");
      reset();
    } catch (err) {
      setStatus("error");
      setServerError(err.message || "Unable to send your message right now.");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-emerald-brand/20 bg-emerald-soft/60 p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-brand text-white">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-bold text-navy">Message Sent Successfully</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-subtle">
          Thank you for reaching out to SDI Ummeed. Our team will review your inquiry and
          respond shortly.
        </p>
        <Button
          variant="outline"
          size="sm"
          className="mt-6"
          onClick={() => setStatus("idle")}
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-2xl border border-surface-border bg-white p-6 shadow-soft sm:p-8"
    >
      <div>
        <h2 className="text-xl font-bold text-navy sm:text-2xl">Send Us a Message</h2>
        <p className="mt-1 text-sm text-ink-muted">
          Questions about seminars, school audits, volunteering, or partnerships? Write to us.
        </p>
      </div>

      {status === "error" && serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-fullName" className="text-sm font-medium text-navy">
            Full Name *
          </label>
          <input
            id="contact-fullName"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={!!errors.fullName}
            className={inputCls}
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="text-sm font-medium text-navy">
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            aria-invalid={!!errors.email}
            className={inputCls}
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-phone" className="text-sm font-medium text-navy">
            Phone Number
          </label>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98XXXXXXXX"
            className={inputCls}
            {...register("phone")}
          />
        </div>

        <div>
          <label htmlFor="contact-city" className="text-sm font-medium text-navy">
            City
          </label>
          <input
            id="contact-city"
            type="text"
            autoComplete="address-level2"
            placeholder="e.g., Mumbai"
            className={inputCls}
            {...register("city")}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-topic" className="text-sm font-medium text-navy">
          Subject *
        </label>
        <select
          id="contact-topic"
          className={inputCls}
          aria-invalid={!!errors.topic}
          {...register("topic")}
        >
          {inquiryTopics.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
        {errors.topic && (
          <p className="mt-1 text-xs text-red-600">{errors.topic.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="text-sm font-medium text-navy">
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder="Tell us how we can help or how you would like to collaborate..."
          aria-invalid={!!errors.message}
          className={inputCls}
          {...register("message")}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
        )}
      </div>

      {/* Honeypot */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" {...register("website")} />
        </label>
      </div>

      <Button type="submit" size="lg" disabled={status === "submitting"} className="w-full sm:w-auto">
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending Message...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Send Message
          </>
        )}
      </Button>
    </form>
  );
}
