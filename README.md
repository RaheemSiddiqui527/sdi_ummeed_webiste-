# SDI Ummeed — Public Website

Official public-facing website for **SDI Ummeed Progressive Foundation** (`https://sdiummeed.org/`), built with **Next.js App Router**, **Tailwind CSS**, **Framer Motion**, and **Supabase**.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router, JavaScript / JSX) & React 19
- **Styling & UI:** Tailwind CSS, Lucide Icons, Framer Motion (`MotionConfig reducedMotion="user"`)
- **Forms & Validation:** React Hook Form, Zod (shared client & server validation)
- **Database & Storage:** Supabase (`@supabase/supabase-js`)
- **Media:** Next.js Image optimization (WebP), local `/public/images/` posters & photos, and `/public/videos/` session clips

---

## Application Routes

| Route | Visibility | Purpose |
|---|---|---|
| `/` | Public | Homepage — Hero, Verbatim *About SDI Ummeed*, Vision & Mission, Domain Explorer, Initiatives, Impact Stats, Journey Since 2014, Upcoming Events, Career Resources, Nationwide Branches, Registration Modal |
| `/about` | Public | Organizational Story, Vision & Mission, Leadership (*Hazrat Maulana Mohammed Shakir Noori* & *Qari Mohammed Rizwan Khan*), Core Values, Journey, Associations |
| `/domains` | Public | Education, Professional Development & Career Guidance, and Healthcare programs |
| `/events` | Public | Dynamic Upcoming Events, Past Highlights, Interactive Multi-Photo Gallery, and Session Video Player |
| `/resources` | Public | Supabase-backed Career & Study PDFs (`/resources/*.pdf`) with live search, category filter, and Newsletter subscription |
| `/contact` | Public | Official contact information and spam-protected Contact Inquiry form backed by Supabase |
| `/privacy-policy` & `/terms` | Public | Foundation privacy and terms pages |
| `/ummeed-2027` | Unlisted (`noindex`) | Preserved internal Team Responsibility & Target Commitment form with `localStorage` draft recovery, UUID idempotency, and A4 PDF export |
| `/events/manage` | Unlisted (`noindex`) | Passcode-protected Event Manager to add/edit/publish Upcoming & Past events, upload multi-photo galleries & videos, and manage drafts |

### API Routes

- `POST /api/register` — Validated, rate-limited registration submissions (`registrations`)
- `POST /api/contact` — Validated, rate-limited contact inquiries (`contact_inquiries`)
- `POST /api/newsletter` — Validated newsletter signups (`newsletter_subscribers`)
- `/api/events-admin/*` — Passcode auth (`HttpOnly` signed session cookie), event CRUD, and Supabase Storage photo/video uploads

---

## Project Structure

```text
sdi_ummeed_webiste-/
├── app/
│   ├── (site)/                  # Shared header/footer routes (/, /about, /domains, /events, /events/manage, /resources, /contact, /privacy-policy, /terms)
│   ├── api/                     # Server-side Route Handlers
│   ├── ummeed-2027/             # Preserved internal team commitment workflow
│   ├── layout.js                # Root layout, fonts, NGO JSON-LD, PagePreloader
│   ├── robots.js                # Crawler rules
│   └── sitemap.js               # Dynamic sitemap
├── components/
│   ├── layout/                  # Header, Footer, PagePreloader
│   ├── motion/                  # Framer Motion primitives
│   ├── sections/                # Page sections, EventsList, EventsManager, RegistrationModal, Ummeed2027Form
│   └── ui/                      # Button, Badge, SectionHeader
├── lib/
│   ├── data/                    # Verified organizational copy & event gallery fallbacks
│   ├── supabase/                # Public & server Supabase clients
│   ├── ummeed2027/              # Preserved roles & Canvas PDF generator
│   └── validations/             # Zod schemas
├── public/
│   ├── images/                  # Branding emblem, leadership, campus & event posters/photos
│   ├── resources/               # Downloadable Career & Study PDF guides
│   └── videos/                  # Event highlight video assets
├── services/                    # Server-side data fetchers (eventsService, resourcesService)
├── styles/tokens.css            # Design system CSS tokens
└── supabase/migrations/         # Additive SQL migrations
```

---

## Environment Variables

Create `.env.local` in the project root (never commit `.env.local` to Git):

```env
# Public Supabase URL & Browser Key (Publishable or Anon key)
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-or-anon-key
# (NEXT_PUBLIC_SUPABASE_ANON_KEY is also supported as an alias)

# Canonical site URL
NEXT_PUBLIC_SITE_URL=https://sdiummeed.org

# Server-only keys (NEVER prefix with NEXT_PUBLIC_)
SUPABASE_SERVICE_ROLE_KEY=your-supabase-secret-or-service-role-key
EVENTS_ADMIN_PASSCODE=your-private-team-passcode
```

---

## Supabase Migrations

All migrations in `supabase/migrations/` are additive and preserve existing tables (`registrations`, `resources`, `ummeed_2027_responsibilities`):

1. `20261208000000_ummeed_2027_responsibilities.sql` — `/ummeed-2027` table & RLS
2. `20261209000000_public_website_tables.sql` — Creates `public.events`, `public.contact_inquiries`, and `public.newsletter_subscribers` with RLS policies
3. `20261218000000_events_media_gallery_video.sql` — Adds `gallery_urls` (`jsonb`) and `video_url` (`text`) to `public.events`

Run pending SQL files in the **Supabase SQL Editor** before enabling `/events/manage` writes in production.

---

## Local Development

```bash
# Install dependencies
npm install

# Run local dev server
npm run dev

# Run ESLint check
npm run lint

# Create production build & run locally
npm run build
npm run start
```

---

## Deployment Notes

- When deploying to **Vercel** or **Netlify**:
  1. Set the framework/build command to **Next.js** (`npm run build` — replacing legacy Vite `dist` settings).
  2. Configure all environment variables listed above (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` / `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `EVENTS_ADMIN_PASSCODE`).
  3. Keep the separate Career Guidance System external; this repository serves the public organization website and `/ummeed-2027`.

---

## Author & Repository Info

- **Maintained & Redesigned By:** Raheem Siddiqui (`RaheemSiddiqui527`)
- **GitHub ID:** [@RaheemSiddiqui527](https://github.com/RaheemSiddiqui527)
- **Git Email:** `siddiquiraheem527@gmail.com`
- **Default Branch:** `main`
- **Repository (`origin`):** `https://github.com/RaheemSiddiqui527/sdi_ummeed_webiste-.git`
