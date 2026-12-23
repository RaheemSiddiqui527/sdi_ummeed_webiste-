import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import {
  getSupabaseServiceClient,
  isEventsAdminAuthenticated,
} from "@/lib/eventsAdminAuth";
import { sanitizeText } from "@/lib/utils";
import {
  eventInputSchema,
  eventPatchSchema,
  toEventSlug,
} from "@/lib/validations/event";

const LEGACY_EVENT_COLUMNS =
  "id, created_at, slug, title, category, event_date, time_label, location, audience, description, image_url, registration_url, is_featured, is_published";

const FULL_EVENT_COLUMNS = `${LEGACY_EVENT_COLUMNS}, gallery_urls, video_url`;

function revalidatePublicEventPages() {
  revalidatePath("/");
  revalidatePath("/events");
}

function isMissingTableError(error) {
  return (
    error?.code === "PGRST205" ||
    error?.code === "42P01" ||
    String(error?.message || "").includes("public.events")
  );
}

function isMissingMediaColumnError(error) {
  const msg = String(error?.message || "");
  return (
    error?.code === "42703" ||
    error?.code === "PGRST204" ||
    msg.includes("gallery_urls") ||
    msg.includes("video_url")
  );
}

function normalizeGalleryUrls(urls) {
  if (!Array.isArray(urls)) return [];
  const seen = new Set();
  const out = [];
  for (const raw of urls) {
    const val = String(raw || "").trim();
    if (!val || seen.has(val)) continue;
    seen.add(val);
    out.push(val);
  }
  return out;
}

function withNormalizedMedia(row) {
  if (!row) return row;
  return {
    ...row,
    gallery_urls: normalizeGalleryUrls(row.gallery_urls),
    video_url: row.video_url || null,
  };
}

export async function GET() {
  const authenticated = await isEventsAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const supabase = getSupabaseServiceClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "SUPABASE_SERVICE_ROLE_KEY is missing on the server." },
      { status: 503 }
    );
  }

  let mediaColumnsReady = true;
  let res = await supabase
    .from("events")
    .select(FULL_EVENT_COLUMNS)
    .order("event_date", { ascending: false })
    .order("created_at", { ascending: false });

  if (res.error && isMissingMediaColumnError(res.error)) {
    mediaColumnsReady = false;
    res = await supabase
      .from("events")
      .select(LEGACY_EVENT_COLUMNS)
      .order("event_date", { ascending: false })
      .order("created_at", { ascending: false });
  }

  if (res.error) {
    if (isMissingTableError(res.error)) {
      return NextResponse.json({
        ok: true,
        dbReady: false,
        mediaColumnsReady: false,
        events: [],
      });
    }
    console.error("Admin events fetch error:", res.error.code, res.error.message);
    return NextResponse.json(
      { error: "Could not load events from Supabase." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    ok: true,
    dbReady: true,
    mediaColumnsReady,
    events: (res.data || []).map(withNormalizedMedia),
  });
}

export async function POST(request) {
  const authenticated = await isEventsAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const supabase = getSupabaseServiceClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "SUPABASE_SERVICE_ROLE_KEY is missing on the server." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const parsed = eventInputSchema.safeParse(body);
    if (!parsed.success) {
      const msg = parsed.error.issues?.[0]?.message || "Please check the event details.";
      return NextResponse.json({ error: msg }, { status: 400 });
    }

    const d = parsed.data;
    const baseSlug = d.slug ? sanitizeText(d.slug) : toEventSlug(d.title, d.event_date);

    const legacyPayload = {
      slug: baseSlug,
      title: sanitizeText(d.title),
      category: d.category,
      event_date: d.event_date,
      time_label: d.time_label ? sanitizeText(d.time_label) : null,
      location: sanitizeText(d.location),
      audience: d.audience ? sanitizeText(d.audience) : null,
      description: sanitizeText(d.description),
      image_url: d.image_url ? d.image_url.trim() : null,
      registration_url: d.registration_url ? d.registration_url.trim() : null,
      is_featured: Boolean(d.is_featured),
      is_published: Boolean(d.is_published),
    };

    const fullPayload = {
      ...legacyPayload,
      gallery_urls: normalizeGalleryUrls(d.gallery_urls),
      video_url: d.video_url ? d.video_url.trim() : null,
    };

    let mediaColumnsReady = true;
    let result = await supabase
      .from("events")
      .insert(fullPayload)
      .select(FULL_EVENT_COLUMNS)
      .single();

    if (result.error && isMissingMediaColumnError(result.error)) {
      mediaColumnsReady = false;
      result = await supabase
        .from("events")
        .insert(legacyPayload)
        .select(LEGACY_EVENT_COLUMNS)
        .single();
    }

    if (result.error?.code === "23505") {
      const suffix = Math.random().toString(36).slice(2, 6);
      const retryPayload = mediaColumnsReady
        ? { ...fullPayload, slug: `${baseSlug}-${suffix}`.slice(0, 100) }
        : { ...legacyPayload, slug: `${baseSlug}-${suffix}`.slice(0, 100) };
      result = await supabase
        .from("events")
        .insert(retryPayload)
        .select(mediaColumnsReady ? FULL_EVENT_COLUMNS : LEGACY_EVENT_COLUMNS)
        .single();
    }

    if (result.error) {
      if (isMissingTableError(result.error)) {
        return NextResponse.json(
          { error: "The public.events table has not been created in Supabase yet." },
          { status: 503 }
        );
      }
      console.error("Create event error:", result.error.code, result.error.message);
      return NextResponse.json(
        { error: "Could not save event. Please verify all fields." },
        { status: 400 }
      );
    }

    revalidatePublicEventPages();
    return NextResponse.json(
      { ok: true, mediaColumnsReady, event: withNormalizedMedia(result.data) },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}

export async function PATCH(request) {
  const authenticated = await isEventsAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const supabase = getSupabaseServiceClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "SUPABASE_SERVICE_ROLE_KEY is missing on the server." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const parsed = eventPatchSchema.safeParse(body);
    if (!parsed.success) {
      const msg = parsed.error.issues?.[0]?.message || "Invalid update fields.";
      return NextResponse.json({ error: msg }, { status: 400 });
    }

    const { id, ...rest } = parsed.data;
    const legacyUpdates = {};

    if (rest.title !== undefined) legacyUpdates.title = sanitizeText(rest.title);
    if (rest.slug !== undefined) {
      legacyUpdates.slug = rest.slug
        ? sanitizeText(rest.slug)
        : toEventSlug(rest.title || "event", rest.event_date);
    }
    if (rest.category !== undefined) legacyUpdates.category = rest.category;
    if (rest.event_date !== undefined) legacyUpdates.event_date = rest.event_date;
    if (rest.time_label !== undefined) {
      legacyUpdates.time_label = rest.time_label ? sanitizeText(rest.time_label) : null;
    }
    if (rest.location !== undefined) legacyUpdates.location = sanitizeText(rest.location);
    if (rest.audience !== undefined) {
      legacyUpdates.audience = rest.audience ? sanitizeText(rest.audience) : null;
    }
    if (rest.description !== undefined) legacyUpdates.description = sanitizeText(rest.description);
    if (rest.image_url !== undefined) {
      legacyUpdates.image_url = rest.image_url ? rest.image_url.trim() : null;
    }
    if (rest.registration_url !== undefined) {
      legacyUpdates.registration_url = rest.registration_url
        ? rest.registration_url.trim()
        : null;
    }
    if (rest.is_featured !== undefined) legacyUpdates.is_featured = Boolean(rest.is_featured);
    if (rest.is_published !== undefined) legacyUpdates.is_published = Boolean(rest.is_published);

    const fullUpdates = { ...legacyUpdates };
    if (rest.gallery_urls !== undefined) {
      fullUpdates.gallery_urls = normalizeGalleryUrls(rest.gallery_urls);
    }
    if (rest.video_url !== undefined) {
      fullUpdates.video_url = rest.video_url ? rest.video_url.trim() : null;
    }

    if (Object.keys(fullUpdates).length === 0) {
      return NextResponse.json({ error: "No fields provided to update." }, { status: 400 });
    }

    let mediaColumnsReady = true;
    let res = await supabase
      .from("events")
      .update(fullUpdates)
      .eq("id", id)
      .select(FULL_EVENT_COLUMNS)
      .single();

    if (res.error && isMissingMediaColumnError(res.error)) {
      mediaColumnsReady = false;
      if (Object.keys(legacyUpdates).length === 0) {
        return NextResponse.json(
          {
            error:
              "Please run the Media Columns SQL upgrade in Supabase before saving photo galleries or videos.",
            mediaColumnsReady: false,
          },
          { status: 409 }
        );
      }
      res = await supabase
        .from("events")
        .update(legacyUpdates)
        .eq("id", id)
        .select(LEGACY_EVENT_COLUMNS)
        .single();
    }

    if (res.error) {
      console.error("Update event error:", res.error.code, res.error.message);
      return NextResponse.json({ error: "Could not update event." }, { status: 400 });
    }

    revalidatePublicEventPages();
    return NextResponse.json({
      ok: true,
      mediaColumnsReady,
      event: withNormalizedMedia(res.data),
    });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}

export async function DELETE(request) {
  const authenticated = await isEventsAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const supabase = getSupabaseServiceClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "SUPABASE_SERVICE_ROLE_KEY is missing on the server." },
      { status: 503 }
    );
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id") || "";
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
    return NextResponse.json({ error: "Valid event ID is required." }, { status: 400 });
  }

  const { error } = await supabase.from("events").delete().eq("id", id);
  if (error) {
    console.error("Delete event error:", error.code, error.message);
    return NextResponse.json({ error: "Could not delete event." }, { status: 500 });
  }

  revalidatePublicEventPages();
  return NextResponse.json({ ok: true });
}
