-- Additive migration: Add multi-photo gallery and session video support to public.events
-- Safe to run multiple times in Supabase SQL Editor.

alter table public.events
  add column if not exists gallery_urls jsonb not null default '[]'::jsonb,
  add column if not exists video_url text;

-- Optionally enrich the December 2026 events with their verified gallery photos & video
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
  and video_url is null;
