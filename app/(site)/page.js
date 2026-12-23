import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  HeroReveal,
  InteractiveCard,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { DomainExplorer } from "@/components/sections/DomainExplorer";
import { ImpactStatsBand } from "@/components/sections/ImpactStatsBand";
import { JourneySection } from "@/components/sections/JourneySection";
import { OpenRegistrationButton } from "@/components/sections/OpenRegistrationButton";
import {
  BRANCHES,
  INITIATIVES,
  LEADERSHIP,
  ORGANIZATION,
} from "@/lib/data/siteContent";
import { getPublishedResources } from "@/services/resourcesService";
import { getPublishedEvents } from "@/services/eventsService";
import { isSafeUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata = {
  title: {
    absolute: "SDI Ummeed | Education, Career Guidance & Healthcare",
  },
  description:
    "Official website of SDI Ummeed Progressive Foundation—empowering youth and communities across India through education, career guidance, and healthcare.",
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [{ resources }, { upcoming }] = await Promise.all([
    getPublishedResources({ limit: 6, onlyAvailableFiles: true }),
    getPublishedEvents(),
  ]);

  return (
    <>
      {/* 1. Bright Logo-Matched Institutional Hero */}
      <section className="relative overflow-hidden border-b border-surface-border bg-gradient-to-b from-white via-white to-surface-paper py-14 sm:py-20 lg:py-24">
        <div className="container-page">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <HeroReveal delay={0}>
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-brand/20 bg-emerald-soft px-3.5 py-1 text-xs font-semibold text-emerald-dark">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{ORGANIZATION.legalName}</span>
                </div>
              </HeroReveal>

              <HeroReveal delay={0.07}>
                <h1 className="text-3xl font-bold leading-[1.13] tracking-tight text-navy sm:text-5xl lg:text-[3.3rem]">
                  Empowering the Ummah through{" "}
                  <span className="text-emerald-brand">education</span>,{" "}
                  <span className="text-navy">career</span>, and{" "}
                  <span className="underline decoration-gold decoration-4 underline-offset-4">
                    healthcare
                  </span>
                  .
                </h1>
              </HeroReveal>

              <HeroReveal delay={0.14}>
                <p className="text-base leading-relaxed text-ink-subtle sm:text-lg">
                  Under the visionary guidance of{" "}
                  <strong className="font-semibold text-navy">
                    Ameer-e-Sunni Dawate Islami Hazrat Maulana Mohammed Shakir
                    Noori
                  </strong>{" "}
                  and mentored by{" "}
                  <strong className="font-semibold text-navy">
                    Qari Mohammed Rizwan Khan
                  </strong>
                  , SDI Ummeed unites educators, engineers, doctors, and mentors
                  serving <em>Fi Sabillillah</em> across India.
                </p>
              </HeroReveal>

              <HeroReveal delay={0.2}>
                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                  <Button href="/domains" size="lg">
                    Explore Our Work
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <OpenRegistrationButton variant="green" size="lg">
                    Get Involved
                  </OpenRegistrationButton>
                </div>
              </HeroReveal>

              <HeroReveal delay={0.26}>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-surface-border pt-5 text-xs font-medium text-ink-muted sm:text-sm">
                  <span>{ORGANIZATION.recognition}</span>
                  <span>•</span>
                  <span>17+ Active Cities</span>
                  <span>•</span>
                  <span>Est. 2014</span>
                </div>
              </HeroReveal>
            </div>

            {/* Layered Photo Showcase */}
            <HeroReveal delay={0.12} className="lg:col-span-6">
              <div className="space-y-4">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border-2 border-white bg-white shadow-card">
                  <Image
                    src="/images/hero-seminar.jpg"
                    alt="Students attending an SDI Ummeed educational and career guidance seminar"
                    fill
                    priority
                    quality={95}
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover"
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <Link
                    href="/domains#education"
                    className="group rounded-xl border border-surface-border bg-white p-3.5 text-center shadow-soft transition hover:-translate-y-0.5 hover:border-navy/40"
                  >
                    <p className="text-xs font-bold text-navy group-hover:underline">
                      Education
                    </p>
                    <p className="mt-0.5 text-[11px] text-ink-muted">
                      Audits &amp; Seminars
                    </p>
                  </Link>
                  <Link
                    href="/domains#career"
                    className="group rounded-xl border border-surface-border bg-white p-3.5 text-center shadow-soft transition hover:-translate-y-0.5 hover:border-emerald-brand/50"
                  >
                    <p className="text-xs font-bold text-emerald-brand group-hover:underline">
                      Career Guidance
                    </p>
                    <p className="mt-0.5 text-[11px] text-ink-muted">
                      Psychometric Support
                    </p>
                  </Link>
                  <Link
                    href="/domains#healthcare"
                    className="group rounded-xl border border-surface-border bg-white p-3.5 text-center shadow-soft transition hover:-translate-y-0.5 hover:border-gold/70"
                  >
                    <p className="text-xs font-bold text-gold-dark group-hover:underline">
                      Healthcare
                    </p>
                    <p className="mt-0.5 text-[11px] text-ink-muted">
                      Medical Camps &amp; OPDs
                    </p>
                  </Link>
                </div>
              </div>
            </HeroReveal>
          </div>
        </div>
      </section>

      {/* 2. About SDI Ummeed + Vision/Mission & Leadership Quote */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <Reveal className="space-y-5 lg:col-span-7">
              <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                About SDI Ummeed
              </h2>
              <p className="text-base leading-relaxed text-ink-subtle sm:text-lg">
                Officially registered as the{" "}
                <strong className="font-semibold text-navy">
                  SDI Ummeed Progressive Foundation
                </strong>{" "}
                and recognized by the Charity Commission and NGO Darpan, we are
                more than an organization. We are a movement born from
                conviction, nurtured by dedication, and sustained by the belief
                that when faith meets action, miracles become everyday reality.
              </p>

              <div className="space-y-4 pt-2">
                <h3 className="text-xl font-bold text-navy sm:text-2xl">
                  Born from Purpose. Built with Passion.
                </h3>
                <p className="text-base leading-relaxed text-ink-subtle">
                  Under the visionary guidance of{" "}
                  <strong className="font-semibold text-navy">
                    Ameer-e-Sunni Dawate Islami Hafiz-o-Qari Hazrat Maulana
                    Mohammed Shakir Noori
                  </strong>{" "}
                  and brought to life through the relentless dedication of{" "}
                  <strong className="font-semibold text-navy">
                    Qari Rizwan Khan
                  </strong>
                  , Ummeed emerged not from boardrooms or business plans, but
                  from a profound calling: to serve the Ummah with excellence,
                  integrity, and unwavering commitment.
                </p>
                <p className="text-base leading-relaxed text-ink-subtle">
                  What started as the spark of an &ldquo;Intellectual
                  Wing&rdquo; has ignited into a full-fledged force for
                  educational transformation and youth empowerment&mdash;a living,
                  breathing testament to what happens when professionals
                  don&apos;t just pursue careers, but chase purpose{" "}
                  <em className="font-medium text-navy">Fi Sabillillah</em>.
                </p>
              </div>

              <div className="pt-1">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-emerald-brand"
                >
                  Read our full story and leadership
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <StaggerGroup className="space-y-5 lg:col-span-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1">
                <StaggerItem>
                  <InteractiveCard className="h-full rounded-xl border border-surface-border border-t-4 border-t-navy bg-surface-paper p-6 shadow-soft">
                    <h3 className="text-lg font-bold text-navy">Our Vision</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-subtle">
                      To build an empowered generation of Muslims who excel in
                      both <em>Deen</em> and <em>Duniya</em>, grounded in faith,
                      equipped with knowledge, and guided by purpose.
                    </p>
                  </InteractiveCard>
                </StaggerItem>
                <StaggerItem>
                  <InteractiveCard className="h-full rounded-xl border border-surface-border border-t-4 border-t-emerald-brand bg-surface-paper p-6 shadow-soft">
                    <h3 className="text-lg font-bold text-emerald-dark">
                      Our Mission
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-subtle">
                      To bridge spiritual values and worldly excellence through
                      career counselling, school educational audits, teacher
                      training, and accessible community healthcare.
                    </p>
                  </InteractiveCard>
                </StaggerItem>
              </div>

              <StaggerItem>
                <blockquote className="rounded-xl border-l-4 border-gold bg-surface-paper p-5 font-serif text-sm italic leading-relaxed text-navy sm:text-base">
                  &ldquo;{LEADERSHIP[0].quote}&rdquo;
                  <footer className="mt-2 font-sans text-xs font-semibold not-italic text-ink-muted">
                    &mdash; {LEADERSHIP[0].name}
                  </footer>
                </blockquote>
              </StaggerItem>
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* 3. Interactive Three-Domain Explorer */}
      <section className="border-y border-surface-border bg-surface-paper py-20 sm:py-24">
        <div className="container-page space-y-12">
          <Reveal>
            <SectionHeader
              title="Explore Our Domains"
              description="Switch between our three core areas to see active programs and community services."
            />
          </Reveal>
          <DomainExplorer />
        </div>
      </section>

      {/* 4. Career Guidance Initiative Spotlight */}
      {/* <section className="bg-white py-20 sm:py-24">
        <div className="container-page">
          <Reveal className="grid grid-cols-1 items-center gap-10 rounded-2xl border border-navy/15 bg-navy-soft/50 p-6 shadow-soft sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative aspect-[3/2] overflow-hidden rounded-xl border border-surface-border bg-white shadow-card">
                <Image
                  src="/images/azad-maidan-session-2.jpg"
                  alt="Students and youth attending an SDI Ummeed career guidance session at Azad Maidan"
                  fill
                  quality={95}
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="space-y-4 lg:col-span-6">
              <span className="inline-block rounded-full bg-emerald-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-dark">
                Flagship Initiative
              </span>
              <h2 className="text-2xl font-bold text-navy sm:text-3xl">
                Psychometric-Based Career Guidance
              </h2>
              <p className="text-base leading-relaxed text-ink-subtle">
                Originally formed as SCGT (SDI Career Guidance Team) in 2018,
                our counselling initiative helps students uncover strengths
                through psychometric tools, expert mentoring, and stream-specific
                career roadmaps after SSC and HSC.
              </p>
              <ul className="grid grid-cols-1 gap-2 pt-1 text-sm font-medium text-navy sm:grid-cols-2">
                <li className="rounded-lg bg-white/80 px-3 py-2">
                  • Stream selection after SSC &amp; HSC
                </li>
                <li className="rounded-lg bg-white/80 px-3 py-2">
                  • Science, Commerce, Arts &amp; Law
                </li>
                <li className="rounded-lg bg-white/80 px-3 py-2">
                  • Free downloadable career guides
                </li>
                <li className="rounded-lg bg-white/80 px-3 py-2">
                  • School &amp; college guidance camps
                </li>
              </ul>
              <div className="flex flex-wrap gap-3 pt-2">
                <OpenRegistrationButton variant="green">
                  Register as a Student
                </OpenRegistrationButton>
                <Button href="/resources" variant="outline">
                  Download Career Guides
                </Button>
                {ORGANIZATION.careerGuidancePortalUrl && (
                  <a
                    href={ORGANIZATION.careerGuidancePortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-lg border border-navy/20 bg-white px-5 text-sm font-semibold text-navy hover:bg-navy-soft"
                  >
                    Open Career Guidance Portal
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section> */}

      {/* 5. Programs & Initiatives */}
      <section className="border-t border-surface-border bg-surface-paper py-20 sm:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeader
              title="Our Initiatives"
              description="Structured programs supporting students, teachers, professionals, and families."
            />
          </Reveal>

          <StaggerGroup className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            {INITIATIVES.map((item, idx) => (
              <StaggerItem key={item.key}>
                <InteractiveCard className="h-full rounded-xl border border-surface-border bg-white p-6 shadow-soft transition-colors hover:border-emerald-brand/50">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy-soft text-xs font-bold text-navy">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-navy">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </InteractiveCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 6. Animated Impact Stats */}
      <ImpactStatsBand />

      {/* 7. Scroll-Linked Journey Timeline */}
      <JourneySection surface="white" />

      {/* 8. Events & Resources Preview */}
      <section className="bg-surface-paper py-20 sm:py-24">
        <div className="container-page space-y-16">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 border-b border-surface-border pb-5 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-2xl font-bold text-navy sm:text-3xl">
                  Events &amp; Activities
                </h2>
                <p className="mt-1 text-sm text-ink-muted">
                  Seminars, workshops, and community health outreach.
                </p>
              </div>
              <Link
                href="/events"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-emerald-brand"
              >
                View all events
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {upcoming.length > 0 ? (
              <div
                className={
                  upcoming.length === 1
                    ? "mt-8"
                    : upcoming.length === 2
                    ? "mt-8 grid grid-cols-1 gap-6 md:grid-cols-2"
                    : "mt-8 grid grid-cols-1 gap-6 md:grid-cols-3"
                }
              >
                {upcoming.slice(0, 3).map((ev) => (
                  <InteractiveCard
                    key={ev.id}
                    className={
                      upcoming.length === 1
                        ? "flex flex-col gap-6 rounded-2xl border border-surface-border bg-white p-6 shadow-soft md:flex-row md:items-center"
                        : "flex flex-col justify-between rounded-xl border border-surface-border bg-white p-6 shadow-soft"
                    }
                  >
                    {upcoming.length === 1 && isSafeUrl(ev.image_url) && (
                      <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden rounded-xl border border-surface-border bg-surface-paper p-1.5 md:w-52">
                        <Image
                          src={ev.image_url}
                          alt={ev.title}
                          fill
                          quality={95}
                          unoptimized={!ev.image_url.startsWith("/")}
                          sizes="(max-width: 768px) 100vw, 210px"
                          className="object-contain p-1"
                        />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-block rounded-md bg-emerald-soft px-2.5 py-1 text-xs font-semibold text-emerald-dark">
                            {ev.category}
                          </span>
                          <span className="text-xs font-semibold text-navy">
                            {ev.event_date}
                          </span>
                        </div>
                        <h3 className="mt-3 text-lg font-bold text-navy sm:text-xl">
                          {ev.title}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-ink-muted">
                          {ev.location}
                          {ev.time_label ? ` · ${ev.time_label}` : ""}
                        </p>
                        <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-ink-subtle">
                          {ev.description}
                        </p>
                      </div>
                      <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-surface-border pt-3.5">
                        <Link
                          href="/events"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-emerald-brand"
                        >
                          View event details
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                        {isSafeUrl(ev.registration_url) && (
                          <a
                            href={ev.registration_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-semibold text-emerald-brand hover:underline"
                          >
                            Open link &rarr;
                          </a>
                        )}
                      </div>
                    </div>
                  </InteractiveCard>
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-xl border border-surface-border bg-white p-6 text-sm text-ink-muted">
                Upcoming seminar and medical camp dates are published on our{" "}
                <Link
                  href="/events"
                  className="font-semibold text-navy underline"
                >
                  Events page
                </Link>{" "}
                once finalized.
              </div>
            )}
          </Reveal>

          <Reveal>
            <div className="flex flex-col justify-between gap-4 border-b border-surface-border pb-5 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-2xl font-bold text-navy sm:text-3xl">
                  Career &amp; Study Resources
                </h2>
                <p className="mt-1 text-sm text-ink-muted">
                  Free handbooks to help students choose the right path.
                </p>
              </div>
              <Link
                href="/resources"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-emerald-brand"
              >
                Browse all resources
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {resources.length > 0 ? (
              <StaggerGroup className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                {resources.map((res) => (
                  <StaggerItem key={res.id} className="flex">
                    <InteractiveCard className="flex w-full flex-col justify-between rounded-xl border border-surface-border bg-white p-6 shadow-soft transition-shadow hover:shadow-card">
                      <div>
                        <span className="inline-block rounded-md bg-emerald-soft px-2.5 py-1 text-xs font-semibold text-emerald-dark">
                          {res.category || "Guide"}
                        </span>
                        <h3 className="mt-3 text-lg font-bold text-navy">
                          {res.title}
                        </h3>
                        {res.description && (
                          <p className="mt-2 line-clamp-2 text-sm text-ink-muted">
                            {res.description}
                          </p>
                        )}
                      </div>
                      {isSafeUrl(res.file_url) && (
                        <a
                          href={res.file_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-emerald-brand"
                        >
                          <Download className="h-4 w-4" aria-hidden="true" />
                          Download {res.format || "PDF"}
                        </a>
                      )}
                    </InteractiveCard>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            ) : (
              <div className="mt-6 rounded-xl border border-surface-border bg-white p-6 text-sm text-ink-muted">
                Visit our{" "}
                <Link
                  href="/resources"
                  className="font-semibold text-navy underline"
                >
                  Resources library
                </Link>{" "}
                to download free career PDFs.
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* 9. Branches */}
      <section className="border-t border-surface-border bg-white py-20 sm:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeader
              title="Our Branches"
              description="Serving communities across India."
            />

            <StaggerGroup className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {BRANCHES.map((branch) => (
                <StaggerItem key={branch}>
                  <div className="rounded-lg border border-surface-border bg-surface-paper px-4 py-3 text-center text-sm font-semibold text-navy transition hover:-translate-y-0.5 hover:border-emerald-brand/50 hover:bg-emerald-soft/40">
                    {branch}
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </Reveal>
        </div>
      </section>

      {/* 10. Closing CTA */}
      <section className="border-t border-surface-border bg-navy-soft/50 py-16 sm:py-20">
        <div className="container-page">
          <Reveal className="rounded-2xl border border-navy/15 bg-white px-6 py-12 text-center shadow-card sm:px-12">
            <h2 className="text-2xl font-bold text-navy sm:text-4xl">
              Join Our Mission
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-ink-muted">
              Whether you are a student seeking guidance or a professional ready
              to mentor and serve, there are many ways to get involved.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <OpenRegistrationButton variant="green" size="lg">
                Register Now
              </OpenRegistrationButton>
              <Button href="/contact" variant="outline" size="lg">
                Get in Touch
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
