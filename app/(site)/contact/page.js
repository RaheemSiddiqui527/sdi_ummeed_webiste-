import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { HeroReveal, Reveal } from "@/components/motion/MotionPrimitives";
import { ORGANIZATION } from "@/lib/data/siteContent";

export const metadata = {
  title: "Contact Us",
  description:
    "Get in touch with SDI Ummeed Progressive Foundation in Mumbai for career guidance seminars, school audits, partnerships, or volunteering.",
  alternates: { canonical: "/contact" },
};

const SOCIAL_ICONS = {
  Facebook,
  Instagram,
  LinkedIn: Linkedin,
  YouTube: Youtube,
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-surface-border bg-white py-16 sm:py-24">
        <div className="container-page">
          <HeroReveal className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-semibold tracking-tight text-navy sm:text-5xl">
              Get in Touch
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
              Reach out for school seminars, educational audits, volunteer onboarding, or
              general inquiries.
            </p>
          </HeroReveal>
        </div>
      </section>

      <section className="bg-surface-paper py-16 sm:py-24">
        <div className="container-page">
          <Reveal className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-surface-border bg-white p-6 sm:p-8">
                <h2 className="text-xl font-semibold text-navy">Contact Information</h2>
                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-4">
                    <Mail className="mt-1 h-5 w-5 shrink-0 text-emerald-brand" aria-hidden="true" />
                    <div>
                      <h3 className="text-sm font-semibold text-navy">Email</h3>
                      <a
                        href={`mailto:${ORGANIZATION.email}`}
                        className="mt-0.5 block break-all text-sm text-ink-muted hover:text-navy"
                      >
                        {ORGANIZATION.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="mt-1 h-5 w-5 shrink-0 text-emerald-brand" aria-hidden="true" />
                    <div>
                      <h3 className="text-sm font-semibold text-navy">Phone</h3>
                      <a
                        href={ORGANIZATION.phoneHref}
                        className="mt-0.5 block text-sm text-ink-muted hover:text-navy"
                      >
                        {ORGANIZATION.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-emerald-brand" aria-hidden="true" />
                    <div>
                      <h3 className="text-sm font-semibold text-navy">Address</h3>
                      <address className="mt-0.5 not-italic text-sm leading-relaxed text-ink-muted">
                        {ORGANIZATION.addressLines.map((line, i) => (
                          <span key={i} className="block">
                            {line}
                          </span>
                        ))}
                      </address>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-surface-border bg-white p-6 sm:p-8">
                <h2 className="text-lg font-semibold text-navy">Connect With Us</h2>
                <div className="mt-4 flex flex-wrap gap-3">
                  {ORGANIZATION.socials.map((item) => {
                    const Icon = SOCIAL_ICONS[item.label];
                    return (
                      <a
                        key={item.label}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-surface-border px-3.5 py-2 text-sm font-medium text-navy transition hover:border-emerald-brand"
                      >
                        {Icon && <Icon className="h-4 w-4 text-emerald-brand" aria-hidden="true" />}
                        <span>{item.label}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  );
}
