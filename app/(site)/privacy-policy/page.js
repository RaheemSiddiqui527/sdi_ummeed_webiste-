import Link from "next/link";
import { HeroReveal, Reveal } from "@/components/motion/MotionPrimitives";
import { ORGANIZATION } from "@/lib/data/siteContent";

export const metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for SDI Ummeed Progressive Foundation (sdiummeed.org).",
  alternates: { canonical: "/privacy-policy" },
};

const POLICY_SECTIONS = [
  {
    title: "1. Information We Collect",
    body: "When you register as a student or professional, submit a contact inquiry, subscribe to updates, or complete an internal team responsibility form, we collect only the contact, educational, or professional details you voluntarily provide.",
  },
  {
    title: "2. How We Use Information",
    body: "Your information is used strictly by authorized SDI Ummeed coordinators to deliver educational and career guidance, respond to inquiries, share relevant event or resource updates, and coordinate community initiatives. We never sell, rent, or trade personal information to third parties.",
  },
  {
    title: "3. Data Storage & Security",
    body: "Submitted records are stored securely with restricted access controls and Row Level Security (RLS) policies. Public forms are insert-only for visitors and do not expose submitted personal records to other users.",
  },
  {
    title: "4. Your Choices & Data Requests",
    body: "You may request access, correction, or deletion of your submitted details at any time by contacting the SDI Ummeed Progressive Foundation team via our official email or phone number.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="border-b border-surface-border bg-white py-16 sm:py-24">
        <div className="container-page">
          <HeroReveal className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-semibold tracking-tight text-navy sm:text-5xl">
              Privacy Policy
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
              {ORGANIZATION.legalName} ({ORGANIZATION.recognition})
            </p>
          </HeroReveal>
        </div>
      </section>

      <section className="bg-surface-paper py-16 sm:py-24">
        <div className="container-page">
          <Reveal className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="divide-y divide-surface-border rounded-2xl border border-surface-border bg-white px-6 sm:px-10 lg:col-span-8">
              {POLICY_SECTIONS.map((sec) => (
                <article key={sec.title} className="py-7">
                  <h2 className="text-xl font-semibold text-navy">{sec.title}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-subtle sm:text-base">
                    {sec.body}
                  </p>
                </article>
              ))}
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-surface-border bg-white p-6 sm:p-8">
                <h2 className="text-lg font-semibold text-navy">Data Privacy Contact</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Questions about your registration data or deletion requests? Contact us:
                </p>
                <div className="mt-4 space-y-2 text-sm">
                  <a
                    href={`mailto:${ORGANIZATION.email}`}
                    className="block break-all font-medium text-emerald-brand hover:underline"
                  >
                    {ORGANIZATION.email}
                  </a>
                  <a
                    href={ORGANIZATION.phoneHref}
                    className="block font-medium text-emerald-brand hover:underline"
                  >
                    {ORGANIZATION.phone}
                  </a>
                </div>
                <div className="mt-6 border-t border-surface-border pt-4">
                  <Link
                    href="/terms"
                    className="text-sm font-medium text-navy underline"
                  >
                    Read Terms &amp; Conditions
                  </Link>
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  );
}
