import { getSupabasePublicServerClient } from "@/lib/supabase/server";
import {
  EVENT_PHOTO_GALLERIES,
  EVENT_VIDEOS,
  VERIFIED_EVENTS_FALLBACK,
} from "@/lib/data/eventsFallback";

const LEGACY_SELECT =
  "id, slug, title, category, event_date, time_label, location, audience, description, image_url, registration_url, is_featured, is_published";
const FULL_SELECT = `${LEGACY_SELECT}, gallery_urls, video_url`;

function buildGallery(ev) {
  const dbGallery = Array.isArray(ev.gallery_urls) ? ev.gallery_urls.filter(Boolean) : [];
  const fallbackGallery = EVENT_PHOTO_GALLERIES[ev.slug] || [];
  const base = dbGallery.length > 0 ? dbGallery : ev.gallery || fallbackGallery;
  if (!ev.image_url) return base;
  return base.includes(ev.image_url) ? base : [ev.image_url, ...base];
}

function withGalleries(rows) {
  return (rows || []).map((ev) => ({
    ...ev,
    gallery: buildGallery(ev),
    video_url: ev.video_url || EVENT_VIDEOS[ev.slug] || null,
  }));
}

function splitEventsByDate(rows) {
  const todayIso = new Date().toISOString().slice(0, 10);
  const enriched = withGalleries(rows);
  const upcoming = enriched
    .filter((e) => e.event_date >= todayIso)
    .sort((a, b) => (a.event_date > b.event_date ? 1 : -1));
  const past = enriched
    .filter((e) => e.event_date < todayIso)
    .sort((a, b) => (a.event_date < b.event_date ? 1 : -1));
  return { upcoming, past };
}

/**
 * Fetches CMS-managed events from Supabase `events` table if provisioned.
 * Supports multi-photo galleries (`gallery_urls`) and session videos (`video_url`)
 * gracefully even before the additive media-columns migration is run.
 */
export async function getPublishedEvents() {
  const supabase = getSupabasePublicServerClient();
  if (!supabase) {
    return { ...splitEventsByDate(VERIFIED_EVENTS_FALLBACK), cmsReady: false };
  }

  let res = await supabase
    .from("events")
    .select(FULL_SELECT)
    .eq("is_published", true)
    .order("event_date", { ascending: true });

  if (
    res.error &&
    (res.error.code === "42703" ||
      res.error.code === "PGRST204" ||
      String(res.error.message || "").includes("gallery_urls") ||
      String(res.error.message || "").includes("video_url"))
  ) {
    res = await supabase
      .from("events")
      .select(LEGACY_SELECT)
      .eq("is_published", true)
      .order("event_date", { ascending: true });
  }

  if (res.error) {
    return { ...splitEventsByDate(VERIFIED_EVENTS_FALLBACK), cmsReady: false };
  }

  const rows = res.data && res.data.length > 0 ? res.data : VERIFIED_EVENTS_FALLBACK;
  return { ...splitEventsByDate(rows), cmsReady: true };
}
