import { EventsManager } from "@/components/sections/EventsManager";
import { HeroReveal } from "@/components/motion/MotionPrimitives";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Manage Events",
  description:
    "Add, edit, publish, and manage upcoming and past SDI Ummeed events.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ManageEventsPage() {
  return (
    <>
      <section className="border-b border-surface-border bg-white py-12 sm:py-16">
        <div className="container-page">
          <HeroReveal className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
              SDI Ummeed Event Manager
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              Add upcoming seminars, career guidance workshops, medical camps, posters,
              and registration links directly to the public website.
            </p>
          </HeroReveal>
        </div>
      </section>

      <section className="bg-surface-paper py-12 sm:py-16">
        <div className="container-page">
          <EventsManager />
        </div>
      </section>
    </>
  );
}
