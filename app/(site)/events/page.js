import { EventsList } from "@/components/sections/EventsList";
import { HeroReveal } from "@/components/motion/MotionPrimitives";
import { getPublishedEvents } from "@/services/eventsService";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Events & Activities",
  description:
    "Explore SDI Ummeed's educational seminars, career guidance workshops, and community healthcare camps.",
  alternates: { canonical: "/events" },
};

export default async function EventsPage() {
  const { upcoming, past } = await getPublishedEvents();

  return (
    <>
      <section className="border-b border-surface-border bg-white py-16 sm:py-24">
        <div className="container-page">
          <HeroReveal className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-semibold tracking-tight text-navy sm:text-5xl">
              Events &amp; Activities
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
              Seminars, workshops, health camps, and community gatherings.
            </p>
          </HeroReveal>
        </div>
      </section>

      <section className="bg-surface-paper py-16 sm:py-24">
        <div className="container-page">
          <EventsList upcoming={upcoming} past={past} />
        </div>
      </section>
    </>
  );
}
