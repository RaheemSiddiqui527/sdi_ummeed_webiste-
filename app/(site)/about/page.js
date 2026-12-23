import Image from "next/image";
import { Building2, CheckCircle2, Eye, Target } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  HeroReveal,
  InteractiveCard,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { JourneySection } from "@/components/sections/JourneySection";
import { OpenRegistrationButton } from "@/components/sections/OpenRegistrationButton";
import { Button } from "@/components/ui/Button";
import {
  ASSOCIATIONS,
  CORE_VALUES,
  LEADERSHIP,
  ORGANIZATION,
} from "@/lib/data/siteContent";

export const metadata = {
  title: "About Us",
  description:
    "Learn about SDI Ummeed Progressive Foundation—our story, vision, mission, leadership, core values, journey since 2014, and associated educational institutions.",
  alternates: { canonical: "/about" },
};

const PROFESSIONALS_LIST = [
  {
    role: "IIT Engineers",
    sentence: (
      <>
        We are <strong className="font-semibold text-navy">IIT engineers</strong> who
        code solutions for social change.
      </>
    ),
  },
  {
    role: "Chartered Accountants",
    sentence: (
      <>
        We are{" "}
        <strong className="font-semibold text-navy">chartered accountants</strong> who
        balance books and build better communities.
      </>
    ),
  },
  {
    role: "Entrepreneurs",
    sentence: (
      <>
        We are <strong className="font-semibold text-navy">entrepreneurs</strong> who
        invest in futures, not just profits.
      </>
    ),
  },
  {
    role: "Consultants and Trainers",
    sentence: (
      <>
        We are{" "}
        <strong className="font-semibold text-navy">consultants and trainers</strong>{" "}
        who don&apos;t just advise, we walk alongside those we serve.
      </>
    ),
  },
  {
    role: "Educators",
    sentence: (
      <>
        We are <strong className="font-semibold text-navy">educators</strong> who
        believe every mind holds infinite potential waiting to be unlocked.
      </>
    ),
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-surface-border bg-white py-16 sm:py-24">
        <div className="container-page">
          <HeroReveal className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-semibold tracking-tight text-navy sm:text-5xl">
              About SDI Ummeed
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
              {ORGANIZATION.legalName} — {ORGANIZATION.recognition}.
            </p>
          </HeroReveal>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-surface-paper py-16 sm:py-24">
        <div className="container-page space-y-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <Reveal className="space-y-5 lg:col-span-6">
              <h2 className="text-2xl font-bold text-navy sm:text-3xl">
                Our Story
              </h2>
              <p className="text-base leading-relaxed text-ink-subtle">
                Officially registered as the{" "}
                <strong className="font-semibold text-navy">
                  SDI Ummeed Progressive Foundation
                </strong>{" "}
                and recognized by the Charity Commission and NGO Darpan, we are more than
                an organization. We are a movement born from conviction, nurtured by
                dedication, and sustained by the belief that when faith meets action,
                miracles become everyday reality.
              </p>

              <div className="space-y-3 pt-2">
                <h3 className="text-xl font-bold text-navy sm:text-2xl">
                  Born from Purpose. Built with Passion.
                </h3>
                <p className="text-base leading-relaxed text-ink-subtle">
                  Under the visionary guidance of{" "}
                  <strong className="font-semibold text-navy">
                    Ameer-e-Sunni Dawate Islami Hafiz-o-Qari Hazrat Maulana Mohammed
                    Shakir Noori
                  </strong>{" "}
                  and brought to life through the relentless dedication of{" "}
                  <strong className="font-semibold text-navy">Qari Rizwan Khan</strong>,
                  Ummeed emerged not from boardrooms or business plans, but from a
                  profound calling: to serve the Ummah with excellence, integrity, and
                  unwavering commitment.
                </p>
                <p className="text-base leading-relaxed text-ink-subtle">
                  What started as the spark of an &ldquo;Intellectual Wing&rdquo; has
                  ignited into a full-fledged force for educational transformation and
                  youth empowerment—a living, breathing testament to what happens when
                  professionals don&apos;t just pursue careers, but chase purpose{" "}
                  <em>Fi Sabillillah</em>.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-surface-border bg-white shadow-soft">
                <Image
                  src="/images/leadership-meeting.jpg"
                  alt="Team SDI Ummeed members and scholars in an organizational planning session"
                  fill
                  quality={95}
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          <Reveal className="space-y-5 border-t border-surface-border pt-10">
            <h3 className="text-xl font-bold text-navy sm:text-2xl">
              The Professionals Who Chose Purpose
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {PROFESSIONALS_LIST.map((item) => (
                <div
                  key={item.role}
                  className="rounded-xl border border-surface-border bg-white p-5 shadow-soft"
                >
                  <p className="text-sm leading-relaxed text-ink-subtle">
                    {item.sentence}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-surface-border bg-white p-6 shadow-soft sm:p-8">
              <h3 className="text-xl font-bold text-navy sm:text-2xl">
                Diverse in expertise. United in mission.
              </h3>
              <p className="mt-3 text-base leading-relaxed text-ink-subtle">
                From corporate boardrooms to community centers, from startup ecosystems
                to educational institutions, our team members bring world-class skills
                and choose to channel them where it matters most: empowering the next
                generation.
              </p>
            </div>

            <div className="rounded-2xl border border-surface-border bg-white p-6 shadow-soft sm:p-8">
              <h3 className="text-xl font-bold text-navy sm:text-2xl">
                Not Just Services. Solutions. Not Just Programs. Possibilities.
              </h3>
              <p className="mt-3 text-base leading-relaxed text-ink-subtle">
                We don&apos;t believe in cookie-cutter approaches or one-size-fits-all
                interventions. Every institution we audit, every student we counsel, every
                teacher we train receives our full expertise, customized care, and genuine
                commitment.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="border-y border-surface-border bg-white py-16 sm:py-24">
        <div className="container-page space-y-12">
          <Reveal>
            <SectionHeader
              title="Vision & Mission"
              description="Our guiding purpose and daily commitment to community upliftment."
            />
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Vision Card */}
            <StaggerItem className="lg:col-span-5">
              <InteractiveCard className="flex h-full flex-col justify-between rounded-2xl bg-navy p-8 text-white shadow-card sm:p-10">
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-gold">
                    <Eye className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h2 className="mt-6 text-2xl font-bold text-white sm:text-3xl">
                    Our Vision
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
                    To build an empowered generation of Muslims who excel in both{" "}
                    <em className="text-white">Deen</em> and{" "}
                    <em className="text-white">Duniya</em>, grounded in faith, equipped
                    with knowledge, and guided by purpose so they become contributors to
                    society and catalysts of positive change for the Ummah and the nation.
                  </p>
                </div>

                <div className="mt-8 border-t border-white/15 pt-5 text-xs font-semibold uppercase tracking-wider text-gold">
                  Faith · Knowledge · Purpose
                </div>
              </InteractiveCard>
            </StaggerItem>

            {/* Mission Card */}
            <StaggerItem className="lg:col-span-7">
              <InteractiveCard className="h-full rounded-2xl border border-surface-border border-t-4 border-t-emerald-brand bg-surface-paper p-8 shadow-soft sm:p-10">
                <div className="flex items-center gap-3.5">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-soft text-emerald-brand">
                    <Target className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-navy sm:text-3xl">
                      Our Mission
                    </h2>
                    <p className="text-xs font-medium text-ink-muted sm:text-sm">
                      How we translate vision into measurable impact
                    </p>
                  </div>
                </div>

                <ul className="mt-7 space-y-4">
                  {[
                    <>
                      Bridge spiritual values and worldly excellence through education,
                      guidance, and professional development.
                    </>,
                    <>
                      Conduct career counselling, educational audits, and teacher training
                      that help individuals and schools achieve academic and moral
                      excellence.
                    </>,
                    <>
                      Nurture professionals working <em>Fi Sabillillah</em> to build a
                      stronger, more self-reliant community.
                    </>,
                    <>
                      Uphold the vision of{" "}
                      <strong className="font-semibold text-navy">
                        Hazrat Maulana Mohammed Shakir Noori
                      </strong>{" "}
                      under the mentorship of{" "}
                      <strong className="font-semibold text-navy">
                        Qari Rizwan Khan
                      </strong>{" "}
                      with sincerity and long-term impact.
                    </>,
                  ].map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3.5 rounded-xl border border-surface-border bg-white p-4 text-sm leading-relaxed text-ink-subtle sm:text-base"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-emerald-brand"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </InteractiveCard>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-surface-paper py-16 sm:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeader
              title="Our Leadership"
              description="Visionary leaders guiding our mission"
            />
          </Reveal>

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {LEADERSHIP.map((leader) => (
              <StaggerItem key={leader.name}>
                <article className="h-full rounded-2xl border border-surface-border bg-white p-6 shadow-soft sm:p-8">
                  <div className="flex flex-col items-center gap-4 text-center">
                    <div className="relative h-48 w-48 shrink-0 overflow-hidden rounded-full border-4 border-emerald-brand/20 bg-surface-paper">
                      <Image
                        src={leader.image}
                        alt={leader.name}
                        fill
                        quality={95}
                        sizes="256px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      {leader.honorific && (
                        <p className="text-sm font-semibold text-navy">
                          {leader.honorific}
                        </p>
                      )}
                      <h3 className="mt-1 text-xl font-bold text-navy sm:text-2xl">
                        {leader.name}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-emerald-brand">
                        {leader.role}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink-subtle sm:text-base">
                    {leader.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}

                    <blockquote className="border-l-4 border-emerald-brand pl-4 text-base italic text-navy sm:text-lg">
                      &ldquo;{leader.quote}&rdquo;
                      {leader.quoteAuthor && (
                        <span className="mt-2 block text-sm not-italic text-ink-muted">
                          {leader.quoteAuthor}
                        </span>
                      )}
                    </blockquote>

                    {leader.closingParagraph && <p>{leader.closingParagraph}</p>}
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-t border-surface-border bg-white py-16 sm:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeader
              title="Our Core Values"
              description="The ethical and spiritual commitments guiding every initiative."
            />
          </Reveal>

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((val, idx) => (
              <StaggerItem key={val.number}>
                <InteractiveCard className="h-full rounded-xl border border-surface-border bg-surface-paper p-6 shadow-soft transition-colors hover:border-navy/30 hover:bg-white">
                  <span
                    className={
                      idx % 2 === 0
                        ? "inline-flex h-9 w-9 items-center justify-center rounded-lg bg-navy-soft text-xs font-bold text-navy"
                        : "inline-flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-soft text-xs font-bold text-emerald-dark"
                    }
                  >
                    {val.number}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-navy">{val.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {val.description}
                  </p>
                </InteractiveCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Journey Timeline */}
      <JourneySection surface="paper" />

      {/* Associations */}
      <section className="border-t border-surface-border bg-white py-16 sm:py-24">
        <div className="container-page space-y-12">
          <Reveal>
            <SectionHeader
              title="Our Associations"
              description="Partner schools and educational institutions collaborating with SDI Ummeed."
            />

            <StaggerGroup className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ASSOCIATIONS.map((school, idx) => (
                <StaggerItem key={school}>
                  <InteractiveCard className="flex items-center gap-4 rounded-xl border border-surface-border bg-surface-paper p-5 shadow-soft transition-colors hover:border-emerald-brand/45 hover:bg-white">
                    <span
                      className={
                        idx % 2 === 0
                          ? "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-soft text-navy"
                          : "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-soft text-emerald-brand"
                      }
                    >
                      <Building2 className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold leading-snug text-navy sm:text-base">
                      {school}
                    </span>
                  </InteractiveCard>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </Reveal>

          <Reveal>
            <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-navy/15 bg-navy-soft/50 p-6 sm:flex-row sm:p-8">
              <div className="text-center sm:text-left">
                <h3 className="text-xl font-bold text-navy">
                  Partner With SDI Ummeed
                </h3>
                <p className="mt-1 text-sm text-ink-muted">
                  Invite our team for student career seminars, faculty training, or
                  school educational audits.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap justify-center gap-3">
                <OpenRegistrationButton variant="green">
                  Join SDI Ummeed
                </OpenRegistrationButton>
                <Button href="/contact" variant="outline">
                  Partner With Us
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
