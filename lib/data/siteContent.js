export const ORGANIZATION = {
  name: "SDI Ummeed",
  legalName: "SDI Ummeed Progressive Foundation",
  tagline: "Education | Career | Healthcare",
  recognition: "Registered under the Charity Commission and NGO Darpan",
  shortDescription:
    "Empowering the Ummah through structured education, career guidance, professional development, and accessible healthcare initiatives.",
  email: "teamsdiummeed@gmail.com",
  phone: "+91 97683 15800",
  phoneHref: "tel:+919768315800",
  addressLines: [
    "SDI Ummeed Progressive Foundation",
    "5E, Floor-GDR, Plot-144/152,",
    "Bootwalla Building, Dimtimkar Road,",
    "Nagpada, Mumbai Central,",
    "Mumbai – 400008",
  ],
  socials: [
    { label: "Facebook", url: "https://www.facebook.com/SDIUmmeed/" },
    { label: "Instagram", url: "https://www.instagram.com/sdiummeed/" },
    { label: "LinkedIn", url: "https://www.linkedin.com/company/sdiummeed" },
    { label: "YouTube", url: "https://www.youtube.com/@sdiummeed" },
  ],
  /**
   * Optional URL to the separate Career Guidance System portal.
   * Left null until an official production destination URL is configured.
   */
  careerGuidancePortalUrl: process.env.NEXT_PUBLIC_CGS_PORTAL_URL || null,
};

export const IMPACT_STATS = [
  { number: "15,000+", label: "Lives Impacted" },
  { number: "15+", label: "Active Branches" },
  { number: "25+", label: "Associated Institutes" },
  { number: "250+", label: "Events Conducted" },
];

export const DOMAINS = [
  {
    id: "education",
    title: "Education",
    summary:
      "Strengthening students and institutions through structured academic support, faculty training, and value-based learning.",
    description:
      "Education is at the heart of everything we do. We believe that academic excellence must be accompanied by moral and social awareness. Through our educational programs, we strive to strengthen both students and institutions by providing structured support and opportunities for growth.",
    quote:
      "Our focus is not just to teach students what to think, but how to think—preparing them to excel in both Deen and Duniya.",
    image: "/images/education-program.jpg",
    imageAlt: "Students and educators at an SDI Ummeed exam preparation program",
    programs: [
      {
        title: "Seminars in Schools and Colleges",
        description:
          "Inspiring sessions on academic success, life skills, and moral development.",
      },
      {
        title: "Scholarship Programs",
        description:
          "Financial and career assistance for deserving students to continue their education with dignity.",
      },
      {
        title: "Faculty Development Programs",
        description:
          "Capacity-building sessions for teachers to enhance pedagogy, classroom engagement, and student outcomes.",
      },
      {
        title: "Educational Camps",
        description:
          "Interactive camps that blend learning, teamwork, and values-based education to shape well-rounded individuals.",
      },
    ],
  },
  {
    id: "career",
    title: "Professional Development & Career Guidance",
    summary:
      "Psychometric career counselling, mentorship, and skill-building workshops led by experienced professionals.",
    description:
      "In an ever-changing world, professional excellence requires more than qualifications—it demands continuous learning and purposeful growth. Under the mentorship of seasoned trainers and industry experts, SDI Ummeed organizes impactful learning experiences that equip individuals to lead, communicate, and perform effectively in their fields.",
    quote:
      "Our professional programs are designed to transform competence into confidence, ensuring that individuals succeed in their careers and contribute to the community with integrity.",
    image: "/images/leadership-meeting.jpg",
    imageAlt: "SDI Ummeed professionals and trainers during a planning and guidance session",
    programs: [
      {
        title: "Professional Seminars & Webinars",
        description:
          "Engaging sessions that connect participants with real-world insights from experts across sectors.",
      },
      {
        title: "Workshops & Training Programs",
        description:
          "Practical, skill-focused modules on leadership, communication, analytical thinking, and workplace ethics.",
      },
      {
        title: "Career Development Guidance",
        description:
          "Personalized counselling and tools that help students and professionals align their ambitions with meaningful outcomes.",
      },
    ],
  },
  {
    id: "healthcare",
    title: "Healthcare",
    summary:
      "Accessible medical camps, outpatient consultations, medicine distribution, and preventive health awareness.",
    description:
      "We believe that a healthy community is the foundation of a strong society. SDI Ummeed's healthcare initiatives focus on making essential medical services accessible to those who need them most.",
    quote:
      "Through compassion, service, and professionalism, we aim to uphold the prophetic principle: \"The best among you are those who bring benefit to others.\"",
    image: "/images/healthcare-consultation.jpg",
    imageAlt: "Doctor examining a participant at an SDI Ummeed community medical camp",
    programs: [
      {
        title: "Medical Camps",
        description:
          "Regular camps providing free check-ups and treatment in underserved areas.",
      },
      {
        title: "OPDs and Specialist Consultations",
        description:
          "Ongoing outpatient services by qualified doctors and specialists.",
      },
      {
        title: "Monthly Free Medicine Distribution",
        description:
          "Ensuring continuity of care for chronic patients and low-income families.",
      },
      {
        title: "Health Awareness Drives",
        description:
          "Educational sessions on preventive healthcare, hygiene, and mental well-being.",
      },
    ],
  },
];

export const INITIATIVES = [
  {
    key: "psychometric",
    title: "Psychometric-Based Career Counselling",
    description:
      "A scientifically designed counselling system that helps students discover their true potential, strengths, and career pathways through professional psychometric tools and expert guidance.",
  },
  {
    key: "audits",
    title: "Educational Audits",
    description:
      "A first-of-its-kind initiative where our team evaluates schools on teaching quality, student understanding, and overall academic ecosystem, helping managements raise their institutional standards.",
  },
  {
    key: "faculty",
    title: "Teacher Training & Faculty Development",
    description:
      "Comprehensive training programs that transform teachers into facilitators of learning. Our modules focus on interactive teaching, classroom management, student psychology, and modern pedagogy.",
  },
  {
    key: "seminars",
    title: "Career Guidance Seminars & Camps",
    description:
      "Interactive seminars across schools and colleges that empower students to make informed decisions about education, career, and life, bridging the gap between ambition and clarity.",
  },
  {
    key: "scholarship",
    title: "Student Scholarship Support",
    description:
      "Financial assistance programs designed to ensure that no deserving student's education is hindered due to financial constraints. We identify, support, and mentor bright talents from humble backgrounds.",
  },
  {
    key: "workshops",
    title: "Professional Development Workshops",
    description:
      "Regularly conducted sessions for working professionals on leadership, communication, critical thinking, and workplace ethics enabling them to align career success with purpose and values.",
  },
  {
    key: "health",
    title: "Health & Wellness Camps",
    description:
      "Free medical camps, OPDs, and monthly medicine distribution drives run by qualified doctors, ensuring accessible healthcare for underprivileged families and individuals.",
  },
  {
    key: "outreach",
    title: "Community Outreach Projects",
    description:
      "Social and awareness initiatives focused on education, moral values, and youth engagement, nurturing responsible citizens and strengthening the fabric of society.",
  },
  {
    key: "media",
    title: "Educational Media & Content Creation",
    description:
      "Creating high-quality educational videos, digital courses, and awareness content to make learning accessible, relatable, and value-driven for students across regions.",
  },
  {
    key: "educated",
    title: '"Educated Now Educate" Movement',
    description:
      "A visionary campaign launched by Hazrat Maulana Mohammed Shakir Noori inspiring educated individuals to take responsibility for teaching, mentoring, and guiding others—multiplying the power of knowledge through action.",
  },
];

export const JOURNEY_MILESTONES = [
  {
    year: "2014",
    title: "The Spark of an Idea",
    description:
      "Hazrat Maulana Mohammed Shakir Noori envisioned forming an intellectual team of professionals working Fi Sabillillah to guide and empower the youth of the Ummah.",
  },
  {
    year: "2016",
    title: '"Educated Now Educate" Initiative',
    description:
      "Hazrat launched the call for all educated individuals to teach someone else and spread knowledge, a movement that became the moral foundation of Ummeed.",
  },
  {
    year: "2018",
    title: "Formation of SCGT (SDI Career Guidance Team)",
    description:
      "Under Qari Mohammed Rizwan Khan's mentorship, professionals united to conduct career seminars and counselling programs across institutions.",
  },
  {
    year: "2020",
    title: "Emergence of Team SDI Ummeed",
    description:
      "SCGT evolved into Team SDI Ummeed, a structured group of experts leading impactful educational and professional initiatives, both online and offline.",
  },
  {
    year: "2021",
    title: "Expansion and Collaborations",
    description:
      "Ummeed partnered with schools and colleges nationwide, conducting educational audits, teacher training, and psychometric counselling programs.",
  },
  {
    year: "2023",
    title: "Strengthening the Foundation",
    description:
      "With active branches, study centres, and healthcare initiatives, Ummeed expanded its impact beyond education into holistic community service.",
  },
  {
    year: "2024",
    title: "Registration as SDI Ummeed Progressive Foundation",
    description:
      "Officially registered under the Charity Commission and NGO Darpan, Ummeed became a recognized Foundation with defined focus areas.",
  },
  {
    year: "2025 & Beyond",
    title: "Building the Future",
    description:
      "Guided by Hazrat and mentored by Qari Rizwan Khan, Ummeed continues to nurture leaders, transform institutions, and make hope a living movement.",
  },
];

export const LEADERSHIP = [
  {
    name: "Hazrat Maulana Mohammed Shakir Noori",
    honorific: "Ameere Sunni Dawate Islami, Hafiz o Qari",
    role: "Founder of Sunni Dawate Islami | Chief Patron, SDI Ummeed Progressive Foundation",
    image: "/images/leader-shakir-noori.jpg",
    quote:
      "Education, when rooted in faith and driven by excellence, becomes the most powerful tool of change.",
    quoteAuthor: null,
    paragraphs: [
      "A visionary leader, a reformer, and a mentor to thousands, Hazrat Maulana Mohammed Shakir Abdul Karim Khaniya has dedicated his life to education, spiritual awakening, and community development. As the Ameer of Sunni Dawate Islami, his mission has been to revive authentic Islamic teachings while empowering individuals to lead purposeful, progressive, and value-driven lives.",
      "For over three decades, Hazrat has travelled extensively across the world, from the USA to South Africa, the UK to Saudi Arabia, delivering lectures that blend spiritual wisdom with practical guidance. His words have transformed lives, nurtured faith, and inspired countless youth to align their professional excellence with divine values.",
      "An author of nearly 100 books and composer of over 100 Naats, Hazrat's literary and artistic contributions continue to enrich the hearts and minds of believers. His guidance extends beyond the pulpit, as Chairman of Hera English School, patron of over 50 Darul Ulooms, and the driving inspiration behind numerous educational and humanitarian initiatives across India.",
      "Under his visionary leadership, SDI Ummeed was founded to bridge the gap between Deen and Duniya, empowering students, professionals, and educators with the tools to excel both spiritually and intellectually. His belief is simple yet profound:",
    ],
    closingParagraph:
      "Recognized globally among the 500 Most Influential Muslims by Georgetown University for seven consecutive years, Hazrat continues to lead by example combining humility, intellect, and action to build a stronger, more enlightened Ummah.",
  },
  {
    name: "Qari Mohammed Rizwan Khan",
    honorific: null,
    role: "President, SDI Ummeed Progressive Foundation | Mentor to Team SDI Ummeed",
    image: "/images/leader-rizwan-khan.png",
    quote:
      "Our goal is not just to educate minds, but to elevate hearts and build leaders who serve with sincerity.",
    quoteAuthor: "— Qari Mohammed Rizwan Khan",
    paragraphs: [
      "A true embodiment of dedication, leadership, and humility, Qari Mohammed Rizwan Khan has been the guiding force behind the growth and spirit of Team SDI Ummeed. As the President of SDI Ummeed Progressive Foundation and Mentor to the entire team, he has transformed a vision into a movement shaping professionals into purposeful contributors for the betterment of the Ummah.",
      'With over three decades of experience in education, leadership, and community service, Qari Rizwan Sahab has worked tirelessly to translate Hazrat Maulana Shakir Sahab\'s vision into actionable initiatives. His leadership combines strategic foresight with a deep sense of spirituality, ensuring that every project of Ummeed carries the essence of "Vision, Action, and Impact."',
      "Having served as a Principal, educational advisor, and trainer, he has mentored teachers, professionals, and students across India and abroad. His unique ability to blend professional excellence with Islamic values has earned him respect as both an educator and reformer.",
      "Beyond his administrative role, he continues to inspire as a globally recognized Naat Khwan known lovingly as Bulbule Baghe Madinah, representing Islam on international stages including the BBC, Oxford University, and various institutions in the UK, Africa, and the Middle East.",
      "Under his mentorship, Team SDI Ummeed has evolved into a dynamic body of professionals from diverse fields, IIT engineers, chartered accountants, trainers, and entrepreneurs, all united by one mission: to serve the Ummah with knowledge, discipline, and devotion.",
    ],
    closingParagraph: null,
  },
];

export const CORE_VALUES = [
  {
    number: "01",
    title: "Faith with Purpose",
    description:
      "Every initiative begins with sincerity and dedication to serve Fi Sabillillah. Our faith is a guiding force that inspires excellence in every action.",
  },
  {
    number: "02",
    title: "Professional Integrity",
    description:
      "We uphold the highest standards of honesty, accountability, and ethics across every project, partnership, and promise.",
  },
  {
    number: "03",
    title: "Excellence in Action",
    description:
      "We pursue quality, innovation, and continuous improvement to ensure our impact is real, measurable, and sustainable.",
  },
  {
    number: "04",
    title: "Knowledge Empowerment",
    description:
      "From students to educators to professionals, we cultivate a culture of learning that leads to growth and meaningful contribution.",
  },
  {
    number: "05",
    title: "Collaboration and Community",
    description:
      "Our strength lies in teamwork, mentorship, and partnerships that bring together diverse expertise for a shared mission.",
  },
  {
    number: "06",
    title: "Compassion and Service",
    description:
      "Our programs are designed to uplift, not just educate—to heal, not just help. Service to humanity is at the heart of every initiative.",
  },
  {
    number: "07",
    title: "Legacy of Impact",
    description:
      "Our goal is long-term transformation, measured by the lives changed and the values carried forward.",
  },
];

export const ASSOCIATIONS = [
  "All Hera Schools",
  "Malik Mohammad Islam Al Barkaat School",
  "Pakeeza Knowledge City",
  "Pakeeza Public School",
  "SMGK, Savarkundla Campus",
  "National High School, Rajapur",
  "Hashemiah High School",
  "Ramabai Municipal School, Ghatkopar",
  "Sainath High School, Ghatkopar",
];

export const BRANCHES = [
  "Mumbai",
  "Pune",
  "Amalner",
  "Bhiwandi",
  "Hyderabad",
  "Malegaon",
  "Bhuj Kutchh",
  "Bangalore",
  "Jaipur",
  "Hubli",
  "Hadgud",
  "Basvakalyan",
  "Navi Mumbai",
  "Gulbargah",
  "Bharuch",
  "Nashik",
  "Surat",
];
