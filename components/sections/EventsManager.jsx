"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Database,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  Film,
  ImagePlus,
  Images,
  Loader2,
  Lock,
  LogOut,
  MapPin,
  PlayCircle,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Star,
  Trash2,
  Upload,
  Users,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn, isSafeUrl } from "@/lib/utils";
import {
  EVENT_CATEGORIES,
  PRESET_EVENT_IMAGES,
  PRESET_EVENT_VIDEOS,
  toEventSlug,
} from "@/lib/validations/event";

const MEDIA_UPGRADE_SQL_SNIPPET = `alter table public.events
  add column if not exists gallery_urls jsonb not null default '[]'::jsonb,
  add column if not exists video_url text;

update public.events
set gallery_urls = '[
  "/images/events/al-barkaat-career-counselling-2026-12-12.jpg",
  "/images/events/al-barkaat-counselling-1.jpg",
  "/images/events/al-barkaat-counselling-2.jpg",
  "/images/events/al-barkaat-counselling-3.jpg",
  "/images/events/al-barkaat-counselling-4.jpg",
  "/images/events/al-barkaat-counselling-5.jpg"
]'::jsonb
where slug = 'al-barkaat-kurla-career-counselling-2026-12-12'
  and jsonb_array_length(coalesce(gallery_urls, '[]'::jsonb)) = 0;

update public.events
set gallery_urls = '[
  "/images/events/farooqiya-guest-lecture-2026-12-20.jpg",
  "/images/events/farooqiya-day1-1.jpg",
  "/images/events/farooqiya-day1-2.jpg",
  "/images/events/farooqiya-day1-3.jpg"
]'::jsonb
where slug = 'farooqiya-academic-guest-lecture-series-day-1-2026-12-13'
  and jsonb_array_length(coalesce(gallery_urls, '[]'::jsonb)) = 0;

update public.events
set video_url = '/videos/iqra-bhiwandi-2026-12-13.mp4'
where slug = 'iqra-noori-arabi-madrasa-study-techniques-2026-12-13'
  and video_url is null;`;

const EVENTS_SQL_SNIPPET = `create table if not exists public.events (
  id               uuid primary key default gen_random_uuid(),
  created_at       timestamptz not null default now(),
  slug             text unique not null,
  title            text not null check (char_length(title) between 3 and 160),
  category         text not null check (category in ('Education', 'Career', 'Healthcare', 'Community')),
  event_date       date not null,
  time_label       text check (char_length(time_label) <= 80),
  location         text not null check (char_length(location) between 2 and 160),
  audience         text check (char_length(audience) <= 100),
  description      text not null check (char_length(description) between 10 and 2000),
  image_url        text,
  registration_url text,
  is_featured      boolean not null default false,
  is_published     boolean not null default false
);

create index if not exists events_published_date_idx
  on public.events (is_published, event_date desc);

alter table public.events enable row level security;

drop policy if exists "public can read published events" on public.events;
create policy "public can read published events"
  on public.events
  for select
  to anon, authenticated
  using (is_published = true);

grant select on public.events to anon, authenticated;

insert into public.events (slug, title, category, event_date, time_label, location, audience, description, image_url, registration_url, is_featured, is_published)
values
  ('farooqiya-academic-guest-lecture-series-day-2-2026-12-20', 'Academic Guest Lecture Series (Day 2) — Book-Keeping & Secretarial Practice', 'Education', '2026-12-20', '10:00 AM – 12:00 PM', 'Farooqiya Educational and Skill Development Institute, Behind Andheri Market, Andheri West, Mumbai - 400058', 'Commerce Students (HSC / Junior College)', 'Team SDI Ummeed in association with Farooqiya Masjid & Madrasa Trust presents Academic Guest Lecture Series (Day 2): 10 AM – 11 AM Book-Keeping & Accountancy by Prof. Memon Mohammed Nadeem and 11 AM – 12 PM Secretarial Practice by Prof. Arif Shaikh. Enquiries: +91 97683 15800.', '/images/events/farooqiya-guest-lecture-2026-12-20.jpg', null, true, true),
  ('iqra-noori-arabi-madrasa-study-techniques-2026-12-13', 'Effective Study Techniques & Career Guidance — Iqra Noori Arabi Madrasa', 'Career', '2026-12-13', 'Sunday Session', 'Iqra Noori Arabi Madrasa, Bhiwandi', 'Std 8th, 9th & 10th Students', 'Team SDI Ummeed conducted a session on Effective Study Techniques & Career Guidance for students of Std 8th, 9th & 10th at Iqra Noori Arabi Madrasa, Bhiwandi with one-on-one mentoring.', '/images/events/iqra-bhiwandi-guidance-2026-12-13.jpg', null, true, true),
  ('farooqiya-academic-guest-lecture-series-day-1-2026-12-13', 'Academic Guest Lecture Series (Day 1) — Commerce & Economics', 'Education', '2026-12-13', '10:00 AM – 12:00 PM', 'Farooqiya Educational and Skill Development Institute, Behind Andheri Market, Andheri West, Mumbai - 400058', 'Commerce Students (HSC / Junior College)', 'Day 1 of the Academic Guest Lecture Series: 10 AM – 11 AM Organization of Commerce by Prof. Ahtaj Siddique and 11 AM – 12 PM Economics by Prof. Shaikh Mohammad Mustaq.', '/images/events/farooqiya-guest-lecture-2026-12-20.jpg', null, false, true),
  ('al-barkaat-kurla-career-counselling-2026-12-12', 'One-on-One Career Counselling — Al-Barkaat School, Kurla', 'Career', '2026-12-12', 'Saturday Session', 'Al-Barkaat Malik Muhammad Islam English School, Kurla, Mumbai', 'Class 9th & 10th Students', 'One-on-one career counselling for Class 9th and 10th students at Al-Barkaat School, Kurla covering medicine, psychology, architecture, commerce, and law.', '/images/events/al-barkaat-career-counselling-2026-12-12.jpg', null, true, true)
on conflict (slug) do nothing;`;

function getTodayIso() {
  return new Date().toISOString().slice(0, 10);
}

function getDefaultUpcomingDate(daysAhead = 7) {
  const dt = new Date();
  dt.setDate(dt.getDate() + daysAhead);
  return dt.toISOString().slice(0, 10);
}

function formatPreviewDate(dateStr) {
  if (!dateStr) return { day: "--", month: "TBD", full: "Select a date" };
  try {
    const dt = new Date(`${dateStr}T00:00:00`);
    return {
      day: dt.toLocaleDateString("en-IN", { day: "2-digit" }),
      month: dt.toLocaleDateString("en-IN", { month: "short" }),
      full: dt.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    };
  } catch {
    return { day: "--", month: "", full: dateStr };
  }
}

function createEmptyForm() {
  return {
    title: "",
    slug: "",
    category: "Education",
    event_date: getDefaultUpcomingDate(7),
    time_label: "10:00 AM – 1:00 PM",
    location: "",
    audience: "Students & Parents",
    description: "",
    image_url: "",
    gallery_urls: [],
    video_url: "",
    registration_url: "",
    is_featured: false,
    is_published: true,
  };
}

export function EventsManager() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [config, setConfig] = useState({
    hasSupabaseUrl: true,
    hasServiceRoleKey: true,
    hasAdminPasscode: true,
    ready: true,
  });
  const [authenticated, setAuthenticated] = useState(false);

  // Login form state
  const [passcode, setPasscode] = useState("");
  const [showPasscode, setShowPasscode] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  // Events & DB status
  const [loadingEvents, setLoadingEvents] = useState(false);
  const [dbReady, setDbReady] = useState(true);
  const [mediaColumnsReady, setMediaColumnsReady] = useState(true);
  const [events, setEvents] = useState([]);
  const [sqlCopied, setSqlCopied] = useState(false);
  const [mediaSqlCopied, setMediaSqlCopied] = useState(false);

  // Form state
  const [editingId, setEditingId] = useState(null);
  const [customSlug, setCustomSlug] = useState(false);
  const [form, setForm] = useState(createEmptyForm);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [galleryUrlInput, setGalleryUrlInput] = useState("");
  const [previewMediaTab, setPreviewMediaTab] = useState("photos");
  const [feedback, setFeedback] = useState(null); // { type: 'success' | 'error', text: string }

  // List filter state
  const [listFilter, setListFilter] = useState("all"); // all | upcoming | past | drafts | featured
  const [searchQuery, setSearchQuery] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [busyRowId, setBusyRowId] = useState(null);

  const fileInputRef = useRef(null);
  const galleryFileInputRef = useRef(null);
  const videoFileInputRef = useRef(null);
  const formCardRef = useRef(null);

  const fetchEvents = useCallback(async () => {
    setLoadingEvents(true);
    try {
      const res = await fetch("/api/events-admin", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: "error", text: data.error || "Failed to load events." });
        return;
      }
      setDbReady(Boolean(data.dbReady));
      setMediaColumnsReady(data.mediaColumnsReady !== false);
      setEvents(Array.isArray(data.events) ? data.events : []);
    } catch {
      setFeedback({ type: "error", text: "Network error while loading events." });
    } finally {
      setLoadingEvents(false);
    }
  }, []);

  const checkSession = useCallback(async () => {
    setCheckingAuth(true);
    try {
      const res = await fetch("/api/events-admin/auth", { cache: "no-store" });
      const data = await res.json();
      if (data.config) setConfig(data.config);
      setAuthenticated(Boolean(data.authenticated));
      if (data.authenticated) {
        await fetchEvents();
      }
    } catch {
      setFeedback({ type: "error", text: "Could not check manager session." });
    } finally {
      setCheckingAuth(false);
    }
  }, [fetchEvents]);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  async function handleLogin(e) {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);
    try {
      const res = await fetch("/api/events-admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || "Login failed.");
        return;
      }
      setPasscode("");
      setAuthenticated(true);
      await fetchEvents();
    } catch {
      setLoginError("Could not reach the server. Please try again.");
    } finally {
      setLoginLoading(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/events-admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setEvents([]);
    setEditingId(null);
    setForm(createEmptyForm());
    setFeedback(null);
  }

  function updateField(name, value) {
    setForm((prev) => {
      const next = { ...prev, [name]: value };
      if (!customSlug && (name === "title" || name === "event_date")) {
        next.slug = toEventSlug(
          name === "title" ? value : prev.title,
          name === "event_date" ? value : prev.event_date
        );
      }
      return next;
    });
  }

  function resetForm() {
    setEditingId(null);
    setCustomSlug(false);
    setForm(createEmptyForm());
    setGalleryUrlInput("");
    setPreviewMediaTab("photos");
    setFeedback(null);
  }

  function startEdit(ev) {
    setEditingId(ev.id);
    setCustomSlug(true);
    setForm({
      title: ev.title || "",
      slug: ev.slug || "",
      category: ev.category || "Education",
      event_date: ev.event_date || getDefaultUpcomingDate(7),
      time_label: ev.time_label || "",
      location: ev.location || "",
      audience: ev.audience || "",
      description: ev.description || "",
      image_url: ev.image_url || "",
      gallery_urls: Array.isArray(ev.gallery_urls) ? ev.gallery_urls : [],
      video_url: ev.video_url || "",
      registration_url: ev.registration_url || "",
      is_featured: Boolean(ev.is_featured),
      is_published: Boolean(ev.is_published),
    });
    setGalleryUrlInput("");
    setPreviewMediaTab(ev.video_url && !ev.image_url ? "video" : "photos");
    setFeedback(null);
    formCardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function startDuplicate(ev) {
    const nextDate = getDefaultUpcomingDate(7);
    setEditingId(null);
    setCustomSlug(false);
    setForm({
      title: `${ev.title} (Copy)`.slice(0, 160),
      slug: toEventSlug(`${ev.title} copy`, nextDate),
      category: ev.category || "Education",
      event_date: nextDate,
      time_label: ev.time_label || "",
      location: ev.location || "",
      audience: ev.audience || "",
      description: ev.description || "",
      image_url: ev.image_url || "",
      gallery_urls: Array.isArray(ev.gallery_urls) ? ev.gallery_urls : [],
      video_url: ev.video_url || "",
      registration_url: ev.registration_url || "",
      is_featured: false,
      is_published: false,
    });
    setGalleryUrlInput("");
    setPreviewMediaTab("photos");
    setFeedback({
      type: "success",
      text: "Copied into form as a new draft. Update the title/date and save when ready.",
    });
    formCardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function uploadMediaFile(file) {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/events-admin/upload", {
      method: "POST",
      body: fd,
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Upload failed.");
    }
    return data.url || data.imageUrl;
  }

  async function handleImageUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    setFeedback(null);

    try {
      const url = await uploadMediaFile(file);
      updateField("image_url", url);
      setPreviewMediaTab("photos");
      setFeedback({ type: "success", text: "Poster photo uploaded successfully." });
    } catch (err) {
      setFeedback({ type: "error", text: err.message || "Photo upload failed." });
    } finally {
      setUploadingImage(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  async function handleGalleryUpload(e) {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploadingGallery(true);
    setFeedback(null);

    try {
      const uploaded = [];
      for (const file of files) {
        const url = await uploadMediaFile(file);
        if (url) uploaded.push(url);
      }
      setForm((prev) => {
        const merged = Array.from(new Set([...(prev.gallery_urls || []), ...uploaded])).slice(0, 15);
        return {
          ...prev,
          image_url: prev.image_url || merged[0] || "",
          gallery_urls: merged,
        };
      });
      setPreviewMediaTab("photos");
      setFeedback({
        type: "success",
        text: `${uploaded.length} gallery photo${uploaded.length === 1 ? "" : "s"} uploaded.`,
      });
    } catch (err) {
      setFeedback({ type: "error", text: err.message || "Gallery upload failed." });
    } finally {
      setUploadingGallery(false);
      if (galleryFileInputRef.current) galleryFileInputRef.current.value = "";
    }
  }

  function handleAddGalleryUrl() {
    const trimmed = galleryUrlInput.trim();
    if (!trimmed) return;
    if (!isSafeUrl(trimmed)) {
      setFeedback({
        type: "error",
        text: "Photo URL must start with https://, http://, or /.",
      });
      return;
    }
    setForm((prev) => {
      const current = prev.gallery_urls || [];
      if (current.includes(trimmed) || current.length >= 15) return prev;
      return {
        ...prev,
        image_url: prev.image_url || trimmed,
        gallery_urls: [...current, trimmed],
      };
    });
    setGalleryUrlInput("");
    setPreviewMediaTab("photos");
  }

  function handleRemoveGalleryPhoto(url) {
    setForm((prev) => ({
      ...prev,
      gallery_urls: (prev.gallery_urls || []).filter((u) => u !== url),
    }));
  }

  async function handleVideoUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingVideo(true);
    setFeedback(null);

    try {
      const url = await uploadMediaFile(file);
      updateField("video_url", url);
      setPreviewMediaTab("video");
      setFeedback({ type: "success", text: "Session video uploaded successfully." });
    } catch (err) {
      setFeedback({ type: "error", text: err.message || "Video upload failed." });
    } finally {
      setUploadingVideo(false);
      if (videoFileInputRef.current) videoFileInputRef.current.value = "";
    }
  }

  async function handleCopyMediaSql() {
    try {
      await navigator.clipboard.writeText(MEDIA_UPGRADE_SQL_SNIPPET);
      setMediaSqlCopied(true);
      setTimeout(() => setMediaSqlCopied(false), 2500);
    } catch {
      setMediaSqlCopied(false);
    }
  }

  async function handleSubmitEvent(e) {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    const payload = {
      ...form,
      slug: (form.slug || toEventSlug(form.title, form.event_date)).trim(),
    };

    try {
      const res = await fetch("/api/events-admin", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingId ? { id: editingId, ...payload } : payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setFeedback({ type: "error", text: data.error || "Could not save event." });
        return;
      }

      if (data.mediaColumnsReady === false) {
        setMediaColumnsReady(false);
      }
      if (editingId) {
        setEvents((prev) => prev.map((row) => (row.id === editingId ? data.event : row)));
        setFeedback({
          type: "success",
          text: `"${data.event.title}" updated successfully.`,
        });
      } else {
        setEvents((prev) => [data.event, ...prev]);
        setFeedback({
          type: "success",
          text: `"${data.event.title}" created and ${
            data.event.is_published ? "published live on /events" : "saved as a draft"
          }.`,
        });
      }

      setEditingId(null);
      setCustomSlug(false);
      setForm(createEmptyForm());
    } catch {
      setFeedback({ type: "error", text: "Network error while saving event." });
    } finally {
      setSaving(false);
    }
  }

  async function handleToggleFlag(ev, field) {
    setBusyRowId(ev.id);
    setFeedback(null);
    try {
      const res = await fetch("/api/events-admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: ev.id, [field]: !ev[field] }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: "error", text: data.error || "Update failed." });
        return;
      }
      setEvents((prev) => prev.map((row) => (row.id === ev.id ? data.event : row)));
    } catch {
      setFeedback({ type: "error", text: "Network error updating event." });
    } finally {
      setBusyRowId(null);
    }
  }

  async function handleDelete(id) {
    setBusyRowId(id);
    setFeedback(null);
    try {
      const res = await fetch(`/api/events-admin?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: "error", text: data.error || "Delete failed." });
        return;
      }
      setEvents((prev) => prev.filter((row) => row.id !== id));
      if (editingId === id) resetForm();
      setConfirmDeleteId(null);
      setFeedback({ type: "success", text: "Event deleted." });
    } catch {
      setFeedback({ type: "error", text: "Network error deleting event." });
    } finally {
      setBusyRowId(null);
    }
  }

  async function handleCopySql() {
    try {
      await navigator.clipboard.writeText(EVENTS_SQL_SNIPPET);
      setSqlCopied(true);
      setTimeout(() => setSqlCopied(false), 2500);
    } catch {
      setSqlCopied(false);
    }
  }

  const todayIso = getTodayIso();

  const stats = useMemo(() => {
    const upcoming = events.filter((e) => e.event_date >= todayIso && e.is_published).length;
    const past = events.filter((e) => e.event_date < todayIso && e.is_published).length;
    const drafts = events.filter((e) => !e.is_published).length;
    return { total: events.length, upcoming, past, drafts };
  }, [events, todayIso]);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return events.filter((ev) => {
      if (listFilter === "upcoming" && ev.event_date < todayIso) return false;
      if (listFilter === "past" && ev.event_date >= todayIso) return false;
      if (listFilter === "drafts" && ev.is_published) return false;
      if (listFilter === "featured" && !ev.is_featured) return false;

      if (!q) return true;
      return (
        ev.title?.toLowerCase().includes(q) ||
        ev.location?.toLowerCase().includes(q) ||
        ev.category?.toLowerCase().includes(q) ||
        ev.description?.toLowerCase().includes(q)
      );
    });
  }, [events, listFilter, searchQuery, todayIso]);

  const previewDate = formatPreviewDate(form.event_date);
  const isUpcomingDate = Boolean(form.event_date && form.event_date >= todayIso);

  if (checkingAuth) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-surface-border bg-white p-10 text-center shadow-soft">
        <Loader2 className="mx-auto h-7 w-7 animate-spin text-navy" />
        <p className="mt-3 text-sm font-medium text-ink-muted">
          Checking Event Manager session...
        </p>
      </div>
    );
  }

  // 1. Server Env Config Incomplete View
  if (!config.ready) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-surface-border bg-white p-6 shadow-soft sm:p-8">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-soft text-gold-dark">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-navy">
              Server Setup Required for Event Manager
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-ink-muted">
              To keep public visitors from creating or editing events on{" "}
              <code className="rounded bg-surface-paper px-1.5 py-0.5 text-navy">
                sdiummeed.org
              </code>
              , Event Manager requires two server-only environment variables in{" "}
              <code className="rounded bg-surface-paper px-1.5 py-0.5 text-navy">
                .env.local
              </code>{" "}
              (and your hosting environment):
            </p>
          </div>
        </div>

        <ul className="mt-6 space-y-3">
          <li className="flex items-center justify-between rounded-xl border border-surface-border bg-surface-paper px-4 py-3 text-sm">
            <div>
              <p className="font-semibold text-navy">NEXT_PUBLIC_SUPABASE_URL</p>
              <p className="text-xs text-ink-muted">Supabase project endpoint</p>
            </div>
            <Badge tone={config.hasSupabaseUrl ? "emerald" : "gold"}>
              {config.hasSupabaseUrl ? "Configured" : "Missing"}
            </Badge>
          </li>
          <li className="flex items-center justify-between rounded-xl border border-surface-border bg-surface-paper px-4 py-3 text-sm">
            <div>
              <p className="font-semibold text-navy">SUPABASE_SERVICE_ROLE_KEY</p>
              <p className="text-xs text-ink-muted">
                Server-only key from Supabase Settings &rarr; API (never expose publicly)
              </p>
            </div>
            <Badge tone={config.hasServiceRoleKey ? "emerald" : "gold"}>
              {config.hasServiceRoleKey ? "Configured" : "Missing"}
            </Badge>
          </li>
          <li className="flex items-center justify-between rounded-xl border border-surface-border bg-surface-paper px-4 py-3 text-sm">
            <div>
              <p className="font-semibold text-navy">EVENTS_ADMIN_PASSCODE</p>
              <p className="text-xs text-ink-muted">
                Your private team passcode to sign in to /events/manage
              </p>
            </div>
            <Badge tone={config.hasAdminPasscode ? "emerald" : "gold"}>
              {config.hasAdminPasscode ? "Configured" : "Missing"}
            </Badge>
          </li>
        </ul>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-surface-border pt-5">
          <Button variant="outline" size="sm" onClick={checkSession}>
            <RefreshCw className="h-4 w-4" />
            Recheck Configuration
          </Button>
          <Button href="/events" variant="secondary" size="sm">
            Back to Public Events
          </Button>
        </div>
      </div>
    );
  }

  // 2. Passcode Sign-In Gate
  if (!authenticated) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-surface-border bg-white p-6 shadow-card sm:p-8">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-navy-soft text-navy">
          <Lock className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-center text-2xl font-bold text-navy">
          Event Manager Sign In
        </h2>
        <p className="mt-1.5 text-center text-sm text-ink-muted">
          Enter your SDI Ummeed team passcode to add or manage upcoming events.
        </p>

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="events-admin-passcode"
              className="mb-1.5 block text-sm font-semibold text-navy"
            >
              Manager Passcode
            </label>
            <div className="relative">
              <input
                id="events-admin-passcode"
                type={showPasscode ? "text" : "password"}
                required
                autoFocus
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter team passcode"
                className="w-full rounded-xl border border-surface-border bg-white px-4 py-2.5 pr-11 text-sm text-ink outline-none transition focus:border-navy focus:ring-2 focus:ring-navy/15"
              />
              <button
                type="button"
                onClick={() => setShowPasscode((v) => !v)}
                aria-label={showPasscode ? "Hide passcode" : "Show passcode"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-navy"
              >
                {showPasscode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {loginError && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <Button type="submit" disabled={loginLoading} className="w-full">
            {loginLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Signing In...
              </>
            ) : (
              "Unlock Event Manager"
            )}
          </Button>
        </form>
      </div>
    );
  }

  // 3. Authenticated Event Studio
  return (
    <div className="space-y-8">
      {/* Top Action & Stats Bar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-surface-border bg-white p-5 shadow-soft sm:flex-row sm:items-center sm:p-6">
        <div className="grid grid-cols-2 gap-4 sm:flex sm:flex-wrap sm:items-center sm:gap-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
              Total Events
            </p>
            <p className="text-2xl font-extrabold text-navy">{stats.total}</p>
          </div>
          <div className="h-8 w-px bg-surface-border hidden sm:block" />
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
              Upcoming Live
            </p>
            <p className="text-2xl font-extrabold text-emerald-brand">{stats.upcoming}</p>
          </div>
          <div className="h-8 w-px bg-surface-border hidden sm:block" />
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
              Past Archive
            </p>
            <p className="text-2xl font-extrabold text-navy">{stats.past}</p>
          </div>
          <div className="h-8 w-px bg-surface-border hidden sm:block" />
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
              Drafts
            </p>
            <p className="text-2xl font-extrabold text-gold-dark">{stats.drafts}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/events"
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-surface-border bg-surface-paper px-4 text-sm font-semibold text-navy transition hover:bg-white"
          >
            View Live Events
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <Button variant="outline" size="sm" onClick={fetchEvents} disabled={loadingEvents}>
            <RefreshCw className={cn("h-4 w-4", loadingEvents && "animate-spin")} />
            Refresh
          </Button>
          <Button variant="secondary" size="sm" onClick={handleLogout}>
            <LogOut className="h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </div>

      {/* Optional One-Time SQL Setup Banner if public.events table doesn't exist yet */}
      {!dbReady && (
        <div className="rounded-2xl border border-gold/40 bg-gold-soft/40 p-6 shadow-soft">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <Database className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
              <div>
                <h2 className="text-base font-bold text-navy">
                  One-Time Supabase Table Setup Needed
                </h2>
                <p className="mt-1 text-sm text-ink-subtle">
                  The <code className="font-semibold text-navy">public.events</code> table is
                  not created in Supabase yet. Copy the SQL below, run it once in your
                  Supabase SQL Editor, then click Check Again.
                </p>
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <Button size="sm" variant="primary" onClick={handleCopySql}>
                {sqlCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {sqlCopied ? "SQL Copied" : "Copy Events SQL"}
              </Button>
              <Button size="sm" variant="outline" onClick={fetchEvents}>
                <RefreshCw className="h-4 w-4" />
                Check Again
              </Button>
            </div>
          </div>

          <pre className="mt-4 max-h-48 overflow-auto rounded-xl border border-surface-border bg-white p-3.5 text-xs leading-relaxed text-navy">
            {EVENTS_SQL_SNIPPET}
          </pre>
        </div>
      )}

      {/* One-Time Media Columns SQL Banner if table exists without gallery_urls/video_url */}
      {dbReady && !mediaColumnsReady && (
        <div className="rounded-2xl border border-gold/40 bg-gold-soft/40 p-6 shadow-soft">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <Database className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
              <div>
                <h2 className="text-base font-bold text-navy">
                  Enable Multi-Photo Gallery &amp; Video Storage in Supabase
                </h2>
                <p className="mt-1 text-sm text-ink-subtle">
                  Run this quick 1-time SQL in your Supabase SQL Editor to add{" "}
                  <code className="font-semibold text-navy">gallery_urls</code> and{" "}
                  <code className="font-semibold text-navy">video_url</code> columns to{" "}
                  <code className="font-semibold text-navy">public.events</code>.
                </p>
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <Button size="sm" variant="primary" onClick={handleCopyMediaSql}>
                {mediaSqlCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {mediaSqlCopied ? "SQL Copied" : "Copy Media SQL"}
              </Button>
              <Button size="sm" variant="outline" onClick={fetchEvents}>
                <RefreshCw className="h-4 w-4" />
                Check Again
              </Button>
            </div>
          </div>

          <pre className="mt-4 max-h-44 overflow-auto rounded-xl border border-surface-border bg-white p-3.5 text-xs leading-relaxed text-navy">
            {MEDIA_UPGRADE_SQL_SNIPPET}
          </pre>
        </div>
      )}

      {/* Create / Edit Event Form + Live Card Preview */}
      <div
        ref={formCardRef}
        className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start"
      >
        <form
          onSubmit={handleSubmitEvent}
          className="space-y-5 rounded-2xl border border-surface-border bg-white p-6 shadow-soft sm:p-8 lg:col-span-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-surface-border pb-4">
            <div>
              <h2 className="text-xl font-bold text-navy sm:text-2xl">
                {editingId ? "Edit Event Details" : "Add Upcoming or Past Event"}
              </h2>
              <p className="mt-0.5 text-xs text-ink-muted sm:text-sm">
                Events dated today or later automatically appear under Upcoming Events.
              </p>
            </div>
            {editingId && (
              <Button type="button" variant="outline" size="sm" onClick={resetForm}>
                <Plus className="h-4 w-4" />
                New Event Instead
              </Button>
            )}
          </div>

          {feedback && (
            <div
              role={feedback.type === "error" ? "alert" : "status"}
              className={cn(
                "flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium",
                feedback.type === "error"
                  ? "border-red-200 bg-red-50 text-red-700"
                  : "border-emerald-brand/30 bg-emerald-soft text-emerald-dark"
              )}
            >
              {feedback.type === "error" ? (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              ) : (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              )}
              <span>{feedback.text}</span>
            </div>
          )}

          {/* Title + Category */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label htmlFor="ev-title" className="mb-1.5 block text-sm font-semibold text-navy">
                Event Title *
              </label>
              <input
                id="ev-title"
                type="text"
                required
                maxLength={160}
                value={form.title}
                onChange={(e) => updateField("title", e.target.value)}
                placeholder="e.g., Career Guidance Seminar — SSC & HSC Students"
                className="w-full rounded-xl border border-surface-border bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-navy focus:ring-2 focus:ring-navy/15"
              />
            </div>

            <div>
              <label htmlFor="ev-category" className="mb-1.5 block text-sm font-semibold text-navy">
                Category *
              </label>
              <select
                id="ev-category"
                value={form.category}
                onChange={(e) => updateField("category", e.target.value)}
                className="w-full rounded-xl border border-surface-border bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-navy focus:ring-2 focus:ring-navy/15"
              >
                {EVENT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Date + Time Label */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="ev-date" className="text-sm font-semibold text-navy">
                  Event Date *
                </label>
                <span
                  className={cn(
                    "text-[11px] font-semibold",
                    isUpcomingDate ? "text-emerald-brand" : "text-ink-muted"
                  )}
                >
                  {isUpcomingDate ? "Will show in Upcoming" : "Will show in Past Archive"}
                </span>
              </div>
              <input
                id="ev-date"
                type="date"
                required
                value={form.event_date}
                onChange={(e) => updateField("event_date", e.target.value)}
                className="w-full rounded-xl border border-surface-border bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-navy focus:ring-2 focus:ring-navy/15"
              />
            </div>

            <div>
              <label htmlFor="ev-time" className="mb-1.5 block text-sm font-semibold text-navy">
                Time Slot
              </label>
              <input
                id="ev-time"
                type="text"
                maxLength={80}
                value={form.time_label}
                onChange={(e) => updateField("time_label", e.target.value)}
                placeholder="e.g., 10:00 AM – 1:30 PM"
                className="w-full rounded-xl border border-surface-border bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-navy focus:ring-2 focus:ring-navy/15"
              />
            </div>
          </div>

          {/* Location + Target Audience */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="ev-location" className="mb-1.5 block text-sm font-semibold text-navy">
                Location / Venue *
              </label>
              <input
                id="ev-location"
                type="text"
                required
                maxLength={160}
                value={form.location}
                onChange={(e) => updateField("location", e.target.value)}
                placeholder="e.g., Al Barkaat School, Kurla, Mumbai"
                className="w-full rounded-xl border border-surface-border bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-navy focus:ring-2 focus:ring-navy/15"
              />
            </div>

            <div>
              <label htmlFor="ev-audience" className="mb-1.5 block text-sm font-semibold text-navy">
                Target Audience
              </label>
              <input
                id="ev-audience"
                type="text"
                maxLength={100}
                value={form.audience}
                onChange={(e) => updateField("audience", e.target.value)}
                placeholder="e.g., Class 9–12 Students & Parents"
                className="w-full rounded-xl border border-surface-border bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-navy focus:ring-2 focus:ring-navy/15"
              />
            </div>
          </div>

          {/* Registration Link */}
          <div>
            <label htmlFor="ev-reg-url" className="mb-1.5 block text-sm font-semibold text-navy">
              Registration / Google Form Link (Optional)
            </label>
            <input
              id="ev-reg-url"
              type="url"
              maxLength={500}
              value={form.registration_url}
              onChange={(e) => updateField("registration_url", e.target.value)}
              placeholder="https://forms.gle/..."
              className="w-full rounded-xl border border-surface-border bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-navy focus:ring-2 focus:ring-navy/15"
            />
          </div>

          {/* Event Photos (Cover Poster + Multi-Photo Gallery) */}
          <div className="space-y-4 rounded-xl border border-surface-border bg-surface-paper p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="ev-image-url" className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy">
                <Images className="h-4 w-4 text-emerald-brand" />
                1. Event Photos (Cover Poster &amp; Photo Gallery)
              </label>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={uploadingImage}
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-navy/20 bg-white px-3 py-1.5 text-xs font-semibold text-navy transition hover:bg-navy-soft disabled:opacity-60"
                >
                  {uploadingImage ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Upload className="h-3.5 w-3.5" />
                  )}
                  {uploadingImage ? "Uploading..." : "Upload Cover"}
                </button>

                <input
                  ref={galleryFileInputRef}
                  type="file"
                  multiple
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleGalleryUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={uploadingGallery}
                  onClick={() => galleryFileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-brand/30 bg-emerald-soft px-3 py-1.5 text-xs font-semibold text-emerald-dark transition hover:bg-emerald-brand hover:text-white disabled:opacity-60"
                >
                  {uploadingGallery ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Plus className="h-3.5 w-3.5" />
                  )}
                  {uploadingGallery ? "Uploading..." : "Add Gallery Photos"}
                </button>
              </div>
            </div>

            <input
              id="ev-image-url"
              type="text"
              maxLength={500}
              value={form.image_url}
              onChange={(e) => updateField("image_url", e.target.value)}
              placeholder="Primary cover photo / poster URL (https://... or /images/...)"
              className="w-full rounded-xl border border-surface-border bg-white px-3.5 py-2 text-sm text-ink outline-none transition focus:border-navy focus:ring-2 focus:ring-navy/15"
            />

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted">
                <ImagePlus className="h-3.5 w-3.5" />
                Quick Presets:
              </span>
              {PRESET_EVENT_IMAGES.map((preset) => (
                <button
                  key={preset.url}
                  type="button"
                  onClick={() => updateField("image_url", preset.url)}
                  className={cn(
                    "rounded-full border px-2.5 py-1 text-xs font-medium transition",
                    form.image_url === preset.url
                      ? "border-navy bg-navy text-white"
                      : "border-surface-border bg-white text-ink-subtle hover:border-navy/40 hover:text-navy"
                  )}
                >
                  {preset.label}
                </button>
              ))}
              {form.image_url && (
                <button
                  type="button"
                  onClick={() => updateField("image_url", "")}
                  className="rounded-full px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-50"
                >
                  Clear Cover
                </button>
              )}
            </div>

            {/* Extra Gallery URL input + Thumbnails Strip */}
            <div className="space-y-2.5 border-t border-surface-border pt-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={galleryUrlInput}
                  onChange={(e) => setGalleryUrlInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddGalleryUrl();
                    }
                  }}
                  placeholder="Optional: paste another session photo URL and click Add"
                  className="flex-1 rounded-xl border border-surface-border bg-white px-3 py-1.5 text-xs text-ink outline-none focus:border-navy"
                />
                <button
                  type="button"
                  onClick={handleAddGalleryUrl}
                  className="rounded-xl border border-surface-border bg-white px-3 py-1.5 text-xs font-semibold text-navy hover:bg-navy-soft"
                >
                  Add URL
                </button>
              </div>

              {(form.gallery_urls || []).length > 0 && (
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-ink-muted">
                    Attached Gallery Photos ({form.gallery_urls.length}/15):
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {form.gallery_urls.map((gUrl, idx) => (
                      <div
                        key={gUrl}
                        className="group relative h-16 w-16 overflow-hidden rounded-xl border border-surface-border bg-white"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={gUrl}
                          alt={`Gallery photo ${idx + 1}`}
                          className="h-full w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveGalleryPhoto(gUrl)}
                          aria-label={`Remove gallery photo ${idx + 1}`}
                          className="absolute right-0.5 top-0.5 rounded-full bg-navy/85 p-0.5 text-white hover:bg-red-600"
                        >
                          <X className="h-3 w-3" />
                        </button>
                        {form.image_url !== gUrl && (
                          <button
                            type="button"
                            onClick={() => updateField("image_url", gUrl)}
                            className="absolute inset-x-0 bottom-0 bg-navy/80 py-0.5 text-[9px] font-semibold text-white opacity-0 transition group-hover:opacity-100"
                          >
                            Set Cover
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Event Video Upload + URL + Preset */}
          <div className="space-y-3 rounded-xl border border-surface-border bg-surface-paper p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="ev-video-url" className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy">
                <Film className="h-4 w-4 text-emerald-brand" />
                2. Event / Session Video (Optional)
              </label>
              <div>
                <input
                  ref={videoFileInputRef}
                  type="file"
                  accept="video/mp4,video/webm,video/quicktime"
                  onChange={handleVideoUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={uploadingVideo}
                  onClick={() => videoFileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-navy/20 bg-white px-3 py-1.5 text-xs font-semibold text-navy transition hover:bg-navy-soft disabled:opacity-60"
                >
                  {uploadingVideo ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Upload className="h-3.5 w-3.5" />
                  )}
                  {uploadingVideo ? "Uploading Video..." : "Upload Video (MP4/WebM)"}
                </button>
              </div>
            </div>

            <input
              id="ev-video-url"
              type="text"
              maxLength={500}
              value={form.video_url}
              onChange={(e) => updateField("video_url", e.target.value)}
              placeholder="Upload MP4 above or paste video URL (https://..., YouTube, or /videos/...)"
              className="w-full rounded-xl border border-surface-border bg-white px-3.5 py-2 text-sm text-ink outline-none transition focus:border-navy focus:ring-2 focus:ring-navy/15"
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {PRESET_EVENT_VIDEOS.map((preset) => (
                  <button
                    key={preset.url}
                    type="button"
                    onClick={() => {
                      updateField("video_url", preset.url);
                      setPreviewMediaTab("video");
                    }}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition",
                      form.video_url === preset.url
                        ? "border-emerald-brand bg-emerald-brand text-white"
                        : "border-surface-border bg-white text-ink-subtle hover:border-navy/40 hover:text-navy"
                    )}
                  >
                    <PlayCircle className="h-3 w-3" />
                    {preset.label}
                  </button>
                ))}
                {form.video_url && (
                  <button
                    type="button"
                    onClick={() => {
                      updateField("video_url", "");
                      setPreviewMediaTab("photos");
                    }}
                    className="rounded-full px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-50"
                  >
                    Clear Video
                  </button>
                )}
              </div>
              <span className="text-[11px] text-ink-muted">
                Direct upload up to 50 MB (or paste URL)
              </span>
            </div>
          </div>

          {/* Description */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="ev-desc" className="text-sm font-semibold text-navy">
                Event Description *
              </label>
              <span className="text-xs text-ink-muted">{form.description.length}/2000</span>
            </div>
            <textarea
              id="ev-desc"
              required
              rows={4}
              maxLength={2000}
              value={form.description}
              onChange={(e) => updateField("description", e.target.value)}
              placeholder="Write event agenda, speakers, eligibility, or instructions for attendees..."
              className="w-full rounded-xl border border-surface-border bg-white px-3.5 py-2.5 text-sm leading-relaxed text-ink outline-none transition focus:border-navy focus:ring-2 focus:ring-navy/15"
            />
          </div>

          {/* URL Slug */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="ev-slug" className="text-sm font-semibold text-navy">
                Event URL Slug
              </label>
              <button
                type="button"
                onClick={() => setCustomSlug((v) => !v)}
                className="text-xs font-semibold text-emerald-brand hover:underline"
              >
                {customSlug ? "Lock to Title" : "Customize Slug"}
              </button>
            </div>
            <input
              id="ev-slug"
              type="text"
              maxLength={100}
              readOnly={!customSlug}
              value={form.slug}
              onChange={(e) => updateField("slug", e.target.value.toLowerCase())}
              placeholder="auto-generated-from-title"
              className={cn(
                "w-full rounded-xl border border-surface-border px-3.5 py-2 text-xs font-mono outline-none",
                customSlug
                  ? "bg-white text-ink focus:border-navy"
                  : "bg-surface-paper text-ink-muted"
              )}
            />
          </div>

          {/* Publish & Feature Toggles */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-surface-border bg-surface-paper px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-navy">Publish Immediately</p>
                <p className="text-xs text-ink-muted">Show live on public /events page</p>
              </div>
              <input
                type="checkbox"
                checked={form.is_published}
                onChange={(e) => updateField("is_published", e.target.checked)}
                className="h-4 w-4 accent-emerald-brand"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-surface-border bg-surface-paper px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-navy">Featured Highlight</p>
                <p className="text-xs text-ink-muted">Mark as a priority event</p>
              </div>
              <input
                type="checkbox"
                checked={form.is_featured}
                onChange={(e) => updateField("is_featured", e.target.checked)}
                className="h-4 w-4 accent-gold"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-surface-border pt-4">
            {editingId && (
              <Button type="button" variant="outline" onClick={resetForm}>
                Cancel Edit
              </Button>
            )}
            <Button type="submit" disabled={saving || !dbReady}>
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : editingId ? (
                "Save Event Changes"
              ) : (
                <>
                  <Plus className="h-4 w-4" />
                  {form.is_published ? "Publish Event" : "Save as Draft"}
                </>
              )}
            </Button>
          </div>
        </form>

        {/* Live Card Preview */}
        <aside className="space-y-4 lg:sticky lg:top-24 lg:col-span-5">
          <div className="rounded-2xl border border-surface-border bg-white p-5 shadow-soft sm:p-6">
            <div className="mb-4 flex items-center justify-between border-b border-surface-border pb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy">
                <Sparkles className="h-3.5 w-3.5 text-gold-dark" />
                Live Website Card Preview
              </span>
              <Badge tone={form.is_published ? "emerald" : "neutral"}>
                {form.is_published ? "Published View" : "Draft Preview"}
              </Badge>
            </div>

            {(isSafeUrl(form.image_url) || isSafeUrl(form.video_url)) && (
              <div className="mb-4 space-y-2.5">
                {isSafeUrl(form.video_url) && (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setPreviewMediaTab("photos")}
                      className={cn(
                        "rounded-lg px-3 py-1 text-xs font-semibold transition",
                        previewMediaTab === "photos"
                          ? "bg-navy text-white"
                          : "bg-surface-paper text-ink-subtle hover:text-navy"
                      )}
                    >
                      Photos ({Math.max(form.gallery_urls?.length || 0, form.image_url ? 1 : 0)})
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewMediaTab("video")}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-lg px-3 py-1 text-xs font-semibold transition",
                        previewMediaTab === "video"
                          ? "bg-emerald-brand text-white"
                          : "bg-surface-paper text-ink-subtle hover:text-navy"
                      )}
                    >
                      <PlayCircle className="h-3.5 w-3.5" />
                      Video Preview
                    </button>
                  </div>
                )}

                {previewMediaTab === "video" && isSafeUrl(form.video_url) ? (
                  <div className="overflow-hidden rounded-xl border border-surface-border bg-black">
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      poster={isSafeUrl(form.image_url) ? form.image_url : undefined}
                      src={form.video_url}
                      className="max-h-72 w-full object-contain"
                    />
                  </div>
                ) : (
                  isSafeUrl(form.image_url) && (
                    <div className="overflow-hidden rounded-xl border border-surface-border bg-surface-paper p-1.5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={form.image_url}
                        alt={form.title || "Event preview poster"}
                        className="max-h-72 w-full object-contain"
                      />
                    </div>
                  )
                )}
              </div>
            )}

            <div className="flex items-start gap-4">
              <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-navy text-white">
                <span className="text-xl font-bold leading-none">{previewDate.day}</span>
                <span className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-gold">
                  {previewDate.month}
                </span>
              </div>

              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone={form.category === "Career" ? "gold" : "emerald"}>
                    {form.category}
                  </Badge>
                  {form.is_featured && <Badge tone="navy">Featured</Badge>}
                </div>
                <h3 className="text-lg font-bold leading-snug text-navy">
                  {form.title || "Your Event Title Will Appear Here"}
                </h3>
              </div>
            </div>

            <div className="mt-4 space-y-1.5 text-xs text-ink-muted">
              {form.time_label && (
                <p className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-emerald-brand" />
                  <span>{form.time_label}</span>
                </p>
              )}
              <p className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-emerald-brand" />
                <span>{form.location || "Location / Venue"}</span>
              </p>
              {form.audience && (
                <p className="flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-emerald-brand" />
                  <span>{form.audience}</span>
                </p>
              )}
            </div>

            <p className="mt-3 text-sm leading-relaxed text-ink-subtle">
              {form.description ||
                "Your event summary, speaker information, and attendee instructions will preview cleanly here."}
            </p>
          </div>
        </aside>
      </div>

      {/* Existing Events Management List */}
      <section className="rounded-2xl border border-surface-border bg-white p-6 shadow-soft sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-surface-border pb-5 md:flex-row md:items-center">
          <div>
            <h2 className="text-xl font-bold text-navy">Manage Existing Events</h2>
            <p className="mt-0.5 text-sm text-ink-muted">
              Edit details, publish or hide drafts, duplicate past events, or delete old entries.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title or venue..."
                aria-label="Search managed events"
                className="w-full rounded-xl border border-surface-border bg-surface-paper py-2 pl-9 pr-3 text-sm text-ink outline-none focus:border-navy sm:w-56"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                { key: "all", label: "All" },
                { key: "upcoming", label: "Upcoming" },
                { key: "past", label: "Past" },
                { key: "drafts", label: "Drafts" },
                { key: "featured", label: "Featured" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setListFilter(tab.key)}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-xs font-semibold transition",
                    listFilter === tab.key
                      ? "bg-navy text-white"
                      : "bg-surface-paper text-ink-subtle hover:text-navy"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {loadingEvents ? (
          <div className="py-12 text-center text-sm text-ink-muted">
            <Loader2 className="mx-auto h-6 w-6 animate-spin text-navy" />
            <p className="mt-2">Loading events...</p>
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="py-12 text-center">
            <Calendar className="mx-auto h-8 w-8 text-ink-muted/60" />
            <p className="mt-2 text-sm font-medium text-navy">No events match this filter</p>
            <p className="mt-1 text-xs text-ink-muted">
              Use the form above to add your next upcoming seminar, camp, or workshop.
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {filteredEvents.map((ev) => {
              const dt = formatPreviewDate(ev.event_date);
              const isUpcoming = ev.event_date >= todayIso;
              const isBusy = busyRowId === ev.id;

              return (
                <article
                  key={ev.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-surface-border bg-surface-paper/60 p-4 transition hover:border-navy/25 sm:flex-row sm:items-center sm:p-5"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-navy text-white">
                      <span className="text-lg font-bold leading-none">{dt.day}</span>
                      <span className="mt-0.5 text-[10px] font-semibold uppercase text-gold">
                        {dt.month}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone={ev.is_published ? "emerald" : "neutral"}>
                          {ev.is_published ? "Published" : "Draft"}
                        </Badge>
                        <Badge tone={isUpcoming ? "navy" : "neutral"}>
                          {isUpcoming ? "Upcoming" : "Past"}
                        </Badge>
                        <Badge tone={ev.category === "Career" ? "gold" : "emerald"}>
                          {ev.category}
                        </Badge>
                        {ev.is_featured && <Badge tone="gold">Featured</Badge>}
                        {(ev.gallery_urls?.length > 0 || ev.image_url) && (
                          <Badge tone="neutral">
                            {ev.gallery_urls?.length > 1
                              ? `${ev.gallery_urls.length} Photos`
                              : "Photo"}
                          </Badge>
                        )}
                        {ev.video_url && <Badge tone="emerald">Video</Badge>}
                      </div>

                      <h3 className="text-base font-bold text-navy sm:text-lg">
                        {ev.title}
                      </h3>

                      <p className="text-xs text-ink-muted">
                        {dt.full}
                        {ev.time_label ? ` · ${ev.time_label}` : ""} · {ev.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleToggleFlag(ev, "is_published")}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-semibold transition",
                        ev.is_published
                          ? "border-surface-border bg-white text-ink-subtle hover:text-navy"
                          : "border-emerald-brand/30 bg-emerald-soft text-emerald-dark"
                      )}
                    >
                      {ev.is_published ? "Unpublish" : "Publish"}
                    </button>

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleToggleFlag(ev, "is_featured")}
                      aria-label={ev.is_featured ? "Unfeature event" : "Feature event"}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition",
                        ev.is_featured
                          ? "border-gold/50 bg-gold-soft text-gold-dark"
                          : "border-surface-border bg-white text-ink-muted hover:text-navy"
                      )}
                    >
                      <Star className="h-3.5 w-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => startEdit(ev)}
                      className="inline-flex items-center gap-1 rounded-lg border border-surface-border bg-white px-3 py-1.5 text-xs font-semibold text-navy hover:bg-navy-soft"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => startDuplicate(ev)}
                      className="inline-flex items-center gap-1 rounded-lg border border-surface-border bg-white px-3 py-1.5 text-xs font-semibold text-ink-subtle hover:text-navy"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      Duplicate
                    </button>

                    {confirmDeleteId === ev.id ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleDelete(ev.id)}
                          className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                        >
                          {isBusy ? "Deleting..." : "Confirm"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded-lg border border-surface-border bg-white px-2.5 py-1.5 text-xs font-semibold text-ink-muted"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(ev.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                        aria-label={`Delete ${ev.title}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
