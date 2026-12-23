import { z } from "zod";
import { isSafeUrl } from "@/lib/utils";

export const EVENT_CATEGORIES = ["Education", "Career", "Healthcare", "Community"];

export const PRESET_EVENT_IMAGES = [
  { label: "Farooqiya Guest Lecture", url: "/images/events/farooqiya-guest-lecture-2026-12-20.jpg" },
  { label: "Iqra Bhiwandi Session", url: "/images/events/iqra-bhiwandi-guidance-2026-12-13.jpg" },
  { label: "Al-Barkaat Counselling", url: "/images/events/al-barkaat-career-counselling-2026-12-12.jpg" },
  { label: "Career Seminar Hall", url: "/images/hero-seminar.jpg" },
  { label: "School Counselling Session", url: "/images/education-program.jpg" },
  { label: "Azad Maidan Session", url: "/images/azad-maidan-session-1.jpg" },
  { label: "Al Barkaat Team Meet", url: "/images/barkat-kurla-meeting-1.jpg" },
  { label: "Healthcare Camp", url: "/images/healthcare-consultation.jpg" },
];

export const PRESET_EVENT_VIDEOS = [
  {
    label: "Iqra Bhiwandi Session Video",
    url: "/videos/iqra-bhiwandi-2026-12-13.mp4",
  },
];

export function toEventSlug(title, eventDate) {
  const base = String(title || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 56);

  const datePart = /^\d{4}-\d{2}-\d{2}$/.test(String(eventDate || ""))
    ? `-${eventDate}`
    : "";

  return `${base || "sdi-ummeed-event"}${datePart}`;
}

function optionalSafeUrlOrEmpty(val) {
  if (!val || !String(val).trim()) return true;
  return isSafeUrl(String(val).trim());
}

export const eventInputSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Event title must be at least 3 characters.")
    .max(160, "Event title must be 160 characters or fewer."),
  slug: z
    .string()
    .trim()
    .max(100, "Slug must be 100 characters or fewer.")
    .regex(/^[a-z0-9-]*$/, "Slug can only use lowercase letters, numbers, and hyphens.")
    .optional()
    .or(z.literal("")),
  category: z.enum(EVENT_CATEGORIES, {
    errorMap: () => ({ message: "Please choose a valid event category." }),
  }),
  event_date: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please pick a valid event date (YYYY-MM-DD)."),
  time_label: z
    .string()
    .trim()
    .max(80, "Time label must be 80 characters or fewer.")
    .optional()
    .or(z.literal("")),
  location: z
    .string()
    .trim()
    .min(2, "Location is required.")
    .max(160, "Location must be 160 characters or fewer."),
  audience: z
    .string()
    .trim()
    .max(100, "Target audience must be 100 characters or fewer.")
    .optional()
    .or(z.literal("")),
  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters.")
    .max(2000, "Description must be 2000 characters or fewer."),
  image_url: z
    .string()
    .trim()
    .max(500, "Image URL is too long.")
    .refine(optionalSafeUrlOrEmpty, "Image URL must start with https://, http://, or /.")
    .optional()
    .or(z.literal("")),
  gallery_urls: z
    .array(
      z
        .string()
        .trim()
        .max(500, "Gallery image URL is too long.")
        .refine((val) => isSafeUrl(val), "Gallery URL must start with https://, http://, or /.")
    )
    .max(15, "You can attach up to 15 photos per event.")
    .optional()
    .default([]),
  video_url: z
    .string()
    .trim()
    .max(500, "Video URL is too long.")
    .refine(optionalSafeUrlOrEmpty, "Video URL must start with https://, http://, or /.")
    .optional()
    .or(z.literal("")),
  registration_url: z
    .string()
    .trim()
    .max(500, "Registration URL is too long.")
    .refine(
      (val) => !val || !val.trim() || /^https?:\/\/.+$/i.test(val.trim()),
      "Registration link must start with https:// or http://."
    )
    .optional()
    .or(z.literal("")),
  is_featured: z.boolean().optional().default(false),
  is_published: z.boolean().optional().default(true),
});

export const eventPatchSchema = eventInputSchema.partial().extend({
  id: z.string().uuid("Valid event ID is required."),
});
