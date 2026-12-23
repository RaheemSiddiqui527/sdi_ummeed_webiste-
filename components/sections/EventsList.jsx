"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  Clock,
  ExternalLink,
  MapPin,
  PlayCircle,
  Users,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { isSafeUrl } from "@/lib/utils";

function getYouTubeEmbedUrl(url) {
  if (typeof url !== "string") return null;
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,15})/
  );
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

function formatEventDate(dateStr) {
  try {
    const date = new Date(`${dateStr}T00:00:00`);
    return {
      day: date.toLocaleDateString("en-IN", { day: "2-digit" }),
      month: date.toLocaleDateString("en-IN", { month: "short" }),
      full: date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    };
  } catch {
    return { day: "--", month: "", full: dateStr };
  }
}

export function EventsList({ upcoming = [], past = [] }) {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [showVideo, setShowVideo] = useState(false);

  function openEventModal(ev, photoIdx = 0, startWithVideo = false) {
    setSelectedEvent(ev);
    setActivePhotoIndex(photoIdx);
    setShowVideo(Boolean(startWithVideo && ev?.video_url));
  }

  return (
    <div className="space-y-16">
      {/* Upcoming Events */}
      <section aria-labelledby="upcoming-events-heading">
        <div className="mb-8">
          <h2 id="upcoming-events-heading" className="text-2xl font-bold text-navy sm:text-3xl">
            Upcoming Events
          </h2>
          <p className="mt-1 text-base text-ink-muted">
            Seminars, workshops, and community drives scheduled by SDI Ummeed.
          </p>
        </div>

        {upcoming.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-surface-border bg-white p-8 text-center sm:p-12">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-soft text-emerald-brand">
              <Calendar className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-navy">
              No Upcoming Events Published Yet
            </h3>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-ink-muted">
              Upcoming seminars, career guidance camps, and medical drives are updated as
              soon as dates are confirmed. Register as a student or professional to receive
              announcements.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button
                size="sm"
                onClick={() => window.dispatchEvent(new CustomEvent("sdi:open-registration"))}
              >
                Register for Updates
              </Button>
              <Button href="/contact" variant="outline" size="sm">
                Host a Session With Us
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            {upcoming.map((ev) => {
              const dt = formatEventDate(ev.event_date);
              return (
                <article
                  key={ev.id}
                  className="flex flex-col gap-6 rounded-2xl border border-surface-border bg-white p-6 shadow-soft transition hover:shadow-card md:flex-row md:items-start"
                >
                  <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-xl bg-navy text-white">
                    <span className="text-2xl font-bold leading-none">{dt.day}</span>
                    <span className="mt-1 text-xs font-semibold uppercase tracking-wider text-gold">
                      {dt.month}
                    </span>
                  </div>

                  {isSafeUrl(ev.image_url) && (
                    <button
                      type="button"
                      onClick={() => openEventModal(ev, 0)}
                      className="relative aspect-[4/5] w-full shrink-0 overflow-hidden rounded-xl border border-surface-border bg-surface-paper p-1.5 transition hover:border-navy/30 md:w-52"
                      aria-label={`View full poster for ${ev.title}`}
                    >
                      <Image
                        src={ev.image_url}
                        alt={ev.title}
                        fill
                        quality={95}
                        unoptimized={!ev.image_url.startsWith("/")}
                        sizes="(max-width: 768px) 100vw, 224px"
                        className="object-contain p-1"
                      />
                    </button>
                  )}

                  <div className="flex-1 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xl font-bold text-navy">{ev.title}</h3>
                      <div className="flex flex-wrap items-center gap-2">
                        {ev.is_featured && <Badge tone="navy">Featured</Badge>}
                        <Badge tone={ev.category === "Career" ? "gold" : "emerald"}>
                          {ev.category}
                        </Badge>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-muted">
                      {ev.time_label && (
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-4 w-4 text-emerald-brand" aria-hidden="true" />
                          {ev.time_label}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-emerald-brand" aria-hidden="true" />
                        {ev.location}
                      </span>
                      {ev.audience && (
                        <span className="inline-flex items-center gap-1.5">
                          <Users className="h-4 w-4 text-emerald-brand" aria-hidden="true" />
                          {ev.audience}
                        </span>
                      )}
                    </div>

                    <p className="text-sm leading-relaxed text-ink-subtle">{ev.description}</p>

                    <div className="flex flex-wrap gap-3 pt-1">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openEventModal(ev, 0)}
                      >
                        {Array.isArray(ev.gallery) && ev.gallery.length > 1
                          ? `View Details & Photos (${ev.gallery.length})`
                          : "View Details"}
                      </Button>
                      {isSafeUrl(ev.video_url) && (
                        <button
                          type="button"
                          onClick={() => openEventModal(ev, 0, true)}
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-emerald-soft px-3.5 text-sm font-semibold text-emerald-dark transition hover:bg-emerald-brand hover:text-white"
                        >
                          <PlayCircle className="h-4 w-4" aria-hidden="true" />
                          Watch Video
                        </button>
                      )}
                      {isSafeUrl(ev.registration_url) && (
                        <a
                          href={ev.registration_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-emerald-brand px-4 text-sm font-semibold text-white transition hover:bg-emerald-dark"
                        >
                          Register
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Past Events & Highlights */}
      <section aria-labelledby="past-events-heading">
        <div className="mb-8">
          <h2 id="past-events-heading" className="text-2xl font-bold text-navy sm:text-3xl">
            Past Events &amp; Community Highlights
          </h2>
          <p className="mt-1 text-base text-ink-muted">
            Snapshots from SDI Ummeed’s education seminars, guidance camps, and medical
            outreach drives.
          </p>
        </div>

        <div className="space-y-8">
          {past.length > 0 && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {past.map((ev) => {
                const dt = formatEventDate(ev.event_date);
                return (
                  <article
                    key={ev.id}
                    className="flex flex-col overflow-hidden rounded-2xl border border-surface-border bg-white shadow-soft"
                  >
                    {isSafeUrl(ev.image_url) && (
                      <button
                        type="button"
                        onClick={() => openEventModal(ev, 0)}
                        className="relative aspect-[4/5] w-full bg-surface-paper p-2 transition hover:bg-navy-soft/40"
                        aria-label={`View details for ${ev.title}`}
                      >
                        <Image
                          src={ev.image_url}
                          alt={ev.title}
                          fill
                          quality={95}
                          unoptimized={!ev.image_url.startsWith("/")}
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-contain p-2"
                        />
                      </button>
                    )}
                    {Array.isArray(ev.gallery) && ev.gallery.length > 1 && (
                      <div className="flex items-center gap-1.5 overflow-x-auto border-t border-surface-border bg-surface-paper/60 px-3 py-2">
                        {ev.gallery.slice(0, 5).map((photoUrl, pIdx) => (
                          <button
                            key={photoUrl}
                            type="button"
                            onClick={() => openEventModal(ev, pIdx)}
                            aria-label={`View photo ${pIdx + 1} for ${ev.title}`}
                            className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-surface-border bg-white transition hover:border-navy"
                          >
                            <Image
                              src={photoUrl}
                              alt=""
                              fill
                              quality={75}
                              unoptimized={!photoUrl.startsWith("/")}
                              sizes="44px"
                              className="object-cover"
                            />
                          </button>
                        ))}
                        {ev.gallery.length > 5 && (
                          <button
                            type="button"
                            onClick={() => openEventModal(ev, 5)}
                            className="flex h-11 shrink-0 items-center justify-center rounded-lg border border-surface-border bg-white px-2 text-xs font-semibold text-navy hover:border-navy"
                          >
                            +{ev.gallery.length - 5}
                          </button>
                        )}
                      </div>
                    )}
                    <div className="flex flex-1 flex-col justify-between space-y-3 p-5">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <Badge tone={ev.category === "Career" ? "gold" : "emerald"}>
                            {ev.category}
                          </Badge>
                          <span className="text-xs font-medium text-ink-muted">{dt.full}</span>
                        </div>
                        <h3 className="text-lg font-bold text-navy">{ev.title}</h3>
                        <div className="space-y-1 text-xs text-ink-muted">
                          <p>{ev.location}</p>
                          {(ev.time_label || ev.audience) && (
                            <p className="font-medium text-navy/80">
                              {[ev.time_label, ev.audience].filter(Boolean).join(" · ")}
                            </p>
                          )}
                        </div>
                        <p className="text-sm leading-relaxed text-ink-subtle">
                          {ev.description}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-surface-border pt-3">
                        <button
                          type="button"
                          onClick={() => openEventModal(ev, 0)}
                          className="text-sm font-semibold text-navy hover:text-emerald-brand"
                        >
                          {Array.isArray(ev.gallery) && ev.gallery.length > 1
                            ? `View photos & details (${ev.gallery.length}) →`
                            : "View details →"}
                        </button>
                        {isSafeUrl(ev.video_url) && (
                          <button
                            type="button"
                            onClick={() => openEventModal(ev, 0, true)}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-soft px-2.5 py-1 text-xs font-semibold text-emerald-dark transition hover:bg-emerald-brand hover:text-white"
                          >
                            <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            Watch Video
                          </button>
                        )}
                        {isSafeUrl(ev.registration_url) && (
                          <a
                            href={ev.registration_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-brand hover:underline"
                          >
                            Event Link
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          <div className="space-y-8">
            {/* Recent Featured Team Gathering */}
            <article className="grid grid-cols-1 gap-6 overflow-hidden rounded-2xl border border-surface-border bg-white p-5 shadow-soft sm:p-7 lg:grid-cols-12 lg:items-center">
              <div className="space-y-3 lg:col-span-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Badge tone="navy">Team Meet</Badge>
                  <span className="text-xs font-semibold text-emerald-brand">
                    8 December 2026
                  </span>
                </div>
                <h3 className="text-xl font-bold text-navy sm:text-2xl">
                  SDI Ummeed Team Meeting — Al Barkaat School, Kurla
                </h3>
                <p className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted">
                  <MapPin className="h-4 w-4 text-emerald-brand" aria-hidden="true" />
                  Al Barkaat School, Kurla, Mumbai
                </p>
                <p className="text-sm leading-relaxed text-ink-subtle sm:text-base">
                  SDI Ummeed team members convened at Al Barkaat School, Kurla on 8
                  December 2026 for team coordination and planning.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-surface-border bg-surface-paper">
                  <Image
                    src="/images/barkat-kurla-meeting-1.jpg"
                    alt="SDI Ummeed team members seated together during the 8 December meeting at Al Barkaat School, Kurla"
                    fill
                    quality={95}
                    sizes="(max-width: 640px) 100vw, 35vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-surface-border bg-surface-paper">
                  <Image
                    src="/images/barkat-kurla-meeting-2.jpg"
                    alt="SDI Ummeed team members reviewing plans on screen at Al Barkaat School, Kurla on 8 December"
                    fill
                    quality={95}
                    sizes="(max-width: 640px) 100vw, 35vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </article>

            {/* Azad Maidan, CST Mumbai Session — 27 November 2026 */}
            <article className="space-y-6 overflow-hidden rounded-2xl border border-surface-border bg-white p-5 shadow-soft sm:p-7">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Badge tone="emerald">Session</Badge>
                    <span className="text-xs font-semibold text-navy">
                      27 November 2026
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-navy sm:text-2xl">
                    SDI Ummeed Session — Azad Maidan, CST Mumbai
                  </h3>
                  <p className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted">
                    <MapPin className="h-4 w-4 text-emerald-brand" aria-hidden="true" />
                    Azad Maidan, CST, Mumbai
                  </p>
                </div>
                <p className="max-w-xl text-sm leading-relaxed text-ink-subtle sm:text-base">
                  SDI Ummeed session held on 27 November 2026 at Azad Maidan, CST
                  Mumbai, bringing together youth, students, and SDI Ummeed team members.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="relative aspect-[3/2] overflow-hidden rounded-xl border border-surface-border bg-surface-paper">
                  <Image
                    src="/images/azad-maidan-session-1.jpg"
                    alt="Speaker addressing attendees alongside SDI Ummeed team members at Azad Maidan, CST Mumbai on 27 November 2026"
                    fill
                    quality={95}
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="relative aspect-[3/2] overflow-hidden rounded-xl border border-surface-border bg-surface-paper">
                  <Image
                    src="/images/azad-maidan-session-2.jpg"
                    alt="Audience of youth and students attending the SDI Ummeed session at Azad Maidan on 27 November 2026"
                    fill
                    quality={95}
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="relative aspect-[3/2] overflow-hidden rounded-xl border border-surface-border bg-surface-paper">
                  <Image
                    src="/images/azad-maidan-session-3.jpg"
                    alt="SDI Ummeed team members seated together during the 27 November 2026 session at Azad Maidan, CST Mumbai"
                    fill
                    quality={95}
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </article>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                {
                  title: "Exam Preparations & Student Counselling",
                  category: "Education",
                  image: "/images/education-program.jpg",
                  alt: "Students and mentors at an SDI Ummeed exam preparation session",
                  summary:
                    "Interactive student counselling and board exam preparation guidance conducted with partner schools.",
                },
                {
                  title: "Community Health & OPD Outreach",
                  category: "Healthcare",
                  image: "/images/healthcare-consultation.jpg",
                  alt: "Medical practitioner conducting respiratory screening at an SDI Ummeed camp",
                  summary:
                    "Free medical screenings, specialist consultations, and preventive health awareness for underserved families.",
                },
                {
                  title: "Youth & Career Guidance Seminars",
                  category: "Career",
                  image: "/images/hero-seminar.jpg",
                  alt: "Speaker addressing a large hall of students during a career seminar",
                  summary:
                    "Large-scale career awareness and mentorship seminars guiding students across branches in India.",
                },
              ].map((item) => (
                <article
                  key={item.title}
                  className="overflow-hidden rounded-2xl border border-surface-border bg-white shadow-soft"
                >
                  <div className="relative aspect-[16/10] w-full bg-surface-paper">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      quality={95}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="space-y-2 p-5">
                    <Badge tone="emerald">{item.category}</Badge>
                    <h3 className="text-lg font-bold text-navy">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-ink-muted">{item.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Event Detail Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-dark/60 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="event-detail-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-surface-border bg-white p-6 shadow-2xl"
            >
            <div className="flex items-start justify-between gap-4">
              <div>
                <Badge tone="emerald">{selectedEvent.category}</Badge>
                <h3 id="event-detail-title" className="mt-2 text-xl font-bold text-navy">
                  {selectedEvent.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                aria-label="Close event details"
                className="rounded-lg p-1.5 text-ink-muted hover:bg-surface-paper hover:text-navy"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-2 text-sm text-ink-muted">
              {isSafeUrl(selectedEvent.video_url) && (
                <div className="mb-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setShowVideo(false)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      !showVideo
                        ? "bg-navy text-white"
                        : "border border-surface-border bg-surface-paper text-ink-subtle hover:text-navy"
                    }`}
                  >
                    Event Poster
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowVideo(true)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      showVideo
                        ? "bg-emerald-brand text-white"
                        : "border border-surface-border bg-surface-paper text-ink-subtle hover:text-navy"
                    }`}
                  >
                    <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Session Video
                  </button>
                </div>
              )}

              {showVideo && isSafeUrl(selectedEvent.video_url) ? (
                (() => {
                  const ytUrl = getYouTubeEmbedUrl(selectedEvent.video_url);
                  if (ytUrl) {
                    return (
                      <div className="mb-4 aspect-video w-full overflow-hidden rounded-xl border border-surface-border bg-black">
                        <iframe
                          src={ytUrl}
                          title={`${selectedEvent.title} video`}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="h-full w-full"
                        />
                      </div>
                    );
                  }
                  return (
                    <div className="mb-4 overflow-hidden rounded-xl border border-surface-border bg-black">
                      <video
                        controls
                        playsInline
                        preload="metadata"
                        poster={
                          isSafeUrl(selectedEvent.image_url)
                            ? selectedEvent.image_url
                            : undefined
                        }
                        src={selectedEvent.video_url}
                        className="max-h-96 w-full object-contain"
                      >
                        Your browser does not support video playback.
                      </video>
                    </div>
                  );
                })()
              ) : (
                (() => {
                  const modalImages =
                    Array.isArray(selectedEvent.gallery) && selectedEvent.gallery.length > 0
                      ? selectedEvent.gallery.filter((u) => isSafeUrl(u))
                      : isSafeUrl(selectedEvent.image_url)
                      ? [selectedEvent.image_url]
                      : [];
                  const activeUrl = modalImages[activePhotoIndex] || modalImages[0];
                  if (!activeUrl) return null;

                  return (
                    <div className="mb-4 space-y-2.5">
                      <div className="relative aspect-[4/5] max-h-80 w-full overflow-hidden rounded-xl border border-surface-border bg-surface-paper">
                        <Image
                          src={activeUrl}
                          alt={selectedEvent.title}
                          fill
                          quality={95}
                          unoptimized={!activeUrl.startsWith("/")}
                          sizes="(max-width: 640px) 100vw, 500px"
                          className="object-contain p-1.5"
                        />
                      </div>
                      {modalImages.length > 1 && (
                        <div className="flex items-center gap-2 overflow-x-auto pb-1">
                          {modalImages.map((imgUrl, idx) => (
                            <button
                              key={imgUrl}
                              type="button"
                              onClick={() => setActivePhotoIndex(idx)}
                              aria-label={`Select photo ${idx + 1}`}
                              className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                                idx === activePhotoIndex
                                  ? "border-emerald-brand"
                                  : "border-surface-border opacity-75 hover:opacity-100"
                              }`}
                            >
                              <Image
                                src={imgUrl}
                                alt=""
                                fill
                                quality={75}
                                unoptimized={!imgUrl.startsWith("/")}
                                sizes="56px"
                                className="object-cover"
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })()
              )}
              <p>
                <strong className="text-navy">Date:</strong>{" "}
                {formatEventDate(selectedEvent.event_date).full}
              </p>
              {selectedEvent.time_label && (
                <p>
                  <strong className="text-navy">Time:</strong> {selectedEvent.time_label}
                </p>
              )}
              <p>
                <strong className="text-navy">Location:</strong> {selectedEvent.location}
              </p>
              {selectedEvent.audience && (
                <p>
                  <strong className="text-navy">Audience:</strong> {selectedEvent.audience}
                </p>
              )}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink-subtle">
              {selectedEvent.description}
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <Button variant="outline" size="sm" onClick={() => setSelectedEvent(null)}>
                Close
              </Button>
              {isSafeUrl(selectedEvent.registration_url) && (
                <a
                  href={selectedEvent.registration_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-emerald-brand px-4 text-sm font-semibold text-white hover:bg-emerald-dark"
                >
                  Register
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
