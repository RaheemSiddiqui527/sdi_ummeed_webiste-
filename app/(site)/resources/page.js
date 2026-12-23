import { ResourcesGrid } from "@/components/sections/ResourcesGrid";
import { NewsletterForm } from "@/components/sections/NewsletterForm";
import { HeroReveal } from "@/components/motion/MotionPrimitives";
import { getPublishedResources } from "@/services/resourcesService";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Resources & Career Guides",
  description:
    "Download free career guidance PDFs, stream handbooks (Science, Commerce, Arts, Law), and study preparation guides from SDI Ummeed.",
  alternates: { canonical: "/resources" },
};

export default async function ResourcesPage() {
  const { resources, error } = await getPublishedResources();

  return (
    <>
      <section className="border-b border-surface-border bg-white py-16 sm:py-24">
        <div className="container-page">
          <HeroReveal className="mx-auto max-w-3xl text-center">
            <h1 className="text-3xl font-semibold tracking-tight text-navy sm:text-5xl">
              Resources &amp; Learning Materials
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
              Free guides, articles, and career handbooks for students and parents.
            </p>
          </HeroReveal>
        </div>
      </section>

      <section className="bg-surface-paper py-16 sm:py-24">
        <div className="container-page space-y-16">
          <ResourcesGrid initialResources={resources} loadError={error} />
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
