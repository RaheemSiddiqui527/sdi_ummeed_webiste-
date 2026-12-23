export const EVENT_VIDEOS = {
  "iqra-noori-arabi-madrasa-study-techniques-2026-12-13":
    "/videos/iqra-bhiwandi-2026-12-13.mp4",
};

export const EVENT_PHOTO_GALLERIES = {
  "farooqiya-academic-guest-lecture-series-day-1-2026-12-13": [
    "/images/events/farooqiya-guest-lecture-2026-12-20.jpg",
    "/images/events/farooqiya-day1-1.jpg",
    "/images/events/farooqiya-day1-2.jpg",
    "/images/events/farooqiya-day1-3.jpg",
  ],
  "al-barkaat-kurla-career-counselling-2026-12-12": [
    "/images/events/al-barkaat-career-counselling-2026-12-12.jpg",
    "/images/events/al-barkaat-counselling-1.jpg",
    "/images/events/al-barkaat-counselling-2.jpg",
    "/images/events/al-barkaat-counselling-3.jpg",
    "/images/events/al-barkaat-counselling-4.jpg",
    "/images/events/al-barkaat-counselling-5.jpg",
  ],
};

/**
 * Verified December 2026 SDI Ummeed events used cleanly until the optional
 * `public.events` table migration + seed is applied in Supabase SQL Editor.
 */
export const VERIFIED_EVENTS_FALLBACK = [
  {
    id: "dec-20-farooqiya-day-2",
    slug: "farooqiya-academic-guest-lecture-series-day-2-2026-12-20",
    title: "Academic Guest Lecture Series (Day 2) — Book-Keeping & Secretarial Practice",
    category: "Education",
    event_date: "2026-12-20",
    time_label: "10:00 AM – 12:00 PM",
    location:
      "Farooqiya Educational and Skill Development Institute, Behind Andheri Market, Andheri West, Mumbai - 400058",
    audience: "Commerce Students (HSC / Junior College)",
    description:
      "Team SDI Ummeed in association with Farooqiya Masjid & Madrasa Trust presents Academic Guest Lecture Series (Day 2): 10 AM – 11 AM Book-Keeping & Accountancy by Prof. Memon Mohammed Nadeem (MBA Finance, M.Com., B.Ed.), followed by 11 AM – 12 PM Secretarial Practice by Prof. Arif Shaikh (M.Com., M.A. Economics, B.Ed.). For registrations & enquiries, contact +91 97683 15800.",
    image_url: "/images/events/farooqiya-guest-lecture-2026-12-20.jpg",
    registration_url: null,
    is_featured: true,
    is_published: true,
  },
  {
    id: "dec-13-iqra-bhiwandi",
    slug: "iqra-noori-arabi-madrasa-study-techniques-2026-12-13",
    title: "Effective Study Techniques & Career Guidance — Iqra Noori Arabi Madrasa",
    category: "Career",
    event_date: "2026-12-13",
    time_label: "Sunday Session",
    location: "Iqra Noori Arabi Madrasa, Bhiwandi",
    audience: "Std 8th, 9th & 10th Students",
    description:
      "Team SDI Ummeed was at Iqra Noori Arabi Madrasa, Bhiwandi for a session on Effective Study Techniques & Career Guidance for students of Std 8th, 9th & 10th. Mentors shared smarter ways to study and sat with students one-on-one to talk about their careers ahead.",
    image_url: "/images/events/iqra-bhiwandi-guidance-2026-12-13.jpg",
    video_url: EVENT_VIDEOS["iqra-noori-arabi-madrasa-study-techniques-2026-12-13"],
    registration_url: null,
    is_featured: true,
    is_published: true,
  },
  {
    id: "dec-13-farooqiya-day-1",
    slug: "farooqiya-academic-guest-lecture-series-day-1-2026-12-13",
    title: "Academic Guest Lecture Series (Day 1) — Commerce & Economics",
    category: "Education",
    event_date: "2026-12-13",
    time_label: "10:00 AM – 12:00 PM",
    location:
      "Farooqiya Educational and Skill Development Institute, Behind Andheri Market, Andheri West, Mumbai - 400058",
    audience: "Commerce Students (HSC / Junior College)",
    description:
      "Day 1 of the Academic Guest Lecture Series presented by Team SDI Ummeed in association with Farooqiya Masjid & Madrasa Trust: 10 AM – 11 AM Organization of Commerce by Prof. Ahtaj Siddique (B.Com., M.Com., M.Phil.) and 11 AM – 12 PM Economics by Prof. Shaikh Mohammad Mustaq (M.A., M.Com., B.Ed., Hindi Ratna).",
    image_url: "/images/events/farooqiya-guest-lecture-2026-12-20.jpg",
    gallery: EVENT_PHOTO_GALLERIES["farooqiya-academic-guest-lecture-series-day-1-2026-12-13"],
    registration_url: null,
    is_featured: false,
    is_published: true,
  },
  {
    id: "dec-12-al-barkaat-kurla",
    slug: "al-barkaat-kurla-career-counselling-2026-12-12",
    title: "One-on-One Career Counselling — Al-Barkaat School, Kurla",
    category: "Career",
    event_date: "2026-12-12",
    time_label: "Saturday Session",
    location: "Al-Barkaat Malik Muhammad Islam English School, Kurla, Mumbai",
    audience: "Class 9th & 10th Students",
    description:
      "Team SDI Ummeed held a career counselling session for Class 9th and 10th students at Al-Barkaat Malik Muhammad Islam English School, Kurla, Mumbai. Students sat one-on-one with counsellors to talk through their interests, stream choices after Class 10, and paths leading to careers from medicine and psychology to architecture, commerce, and law.",
    image_url: "/images/events/al-barkaat-career-counselling-2026-12-12.jpg",
    gallery: EVENT_PHOTO_GALLERIES["al-barkaat-kurla-career-counselling-2026-12-12"],
    registration_url: null,
    is_featured: true,
    is_published: true,
  },
];
