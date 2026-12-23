import Link from "next/link";
import { HeroReveal, Reveal } from "@/components/motion/MotionPrimitives";
import { ORGANIZATION } from "@/lib/data/siteContent";

export const metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for using the SDI Ummeed public website.",
  alternates: { canonical: "/terms" },
};

const TERMS_SECTIONS = [
  {
    title: "1. Acceptable Use",
    body: "This website provides informational materials, free educational PDFs, event announcements, and registration forms for SDI Ummeed Progressive Foundation. By using this site, you agree to submit accurate information and refrain from misusing public forms or automated endpoints.",
  },
  {
    title: "2. Educational & Career Guidance Materials",
    body: "Resources and career guides published in our library are intended for educational awareness and student guidance. Students and families should independently verify official admission criteria, examination dates, and regulatory requirements with respective institutions.",
  },
  {
    title: "3. Healthcare Initiative Disclaimer",
    body: "Information regarding SDI Ummeed medical camps, OPDs, and health awareness drives is for community outreach awareness and does not replace personalized medical diagnosis, prescription, or emergency care from a licensed healthcare provider.",
  },
  {
    title: "4. Intellectual Property & External Links",
    body: "Published SDI Ummeed guides and branding remain the property of SDI Ummeed Progressive Foundation unless otherwise credited. External links are provided for convenience and are governed by their respective platforms.",
  },
];

export default function TermsPage() {
  return (
    <>
      <section className="border-b border-surface-border bg-white py-16 sm:py-24">
        <div className="container-page">
          <HeroReveal className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-semibold tracking-tight text-navy sm:text-5xl">
              Terms &amp; Conditions
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
              Guidelines governing use of the {ORGANIZATION.legalName} public website.
            </p>
          </HeroReveal>
        </div>
      </section>

      <section className="bg-surface-paper py-16 sm:py-24">
        <div className="container-page">
          <Reveal className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="divide-y divide-surface-border rounded-2xl border border-surface-border bg-white px-6 sm:px-10 lg:col-span-8">
              {TERMS_SECTIONS.map((sec) => (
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
                <h2 className="text-lg font-semibold text-navy">Questions on Terms</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  For clarifications regarding these terms or SDI Ummeed resources, email:
                </p>
                <a
                  href={`mailto:${ORGANIZATION.email}`}
                  className="mt-4 block break-all text-sm font-medium text-emerald-brand hover:underline"
                >
                  {ORGANIZATION.email}
                </a>
                <div className="mt-6 border-t border-surface-border pt-4">
                  <Link
                    href="/privacy-policy"
                    className="text-sm font-medium text-navy underline"
                  >
                    Read Privacy Policy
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
