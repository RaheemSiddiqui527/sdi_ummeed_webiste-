export const DEADLINE = "31st December 2027";

const general = [
  { task: "Attend sessions and programs", target: { count: 9, unit: "session" } },
  { task: "Attend team meetings", target: { count: 4, unit: "meeting" } },
  { task: "Organisational travel", target: { count: 2, unit: "travel" } },
];

const speaker = [
  {
    task: "Conduct sessions",
    note: "Invitations elsewhere are over and above these",
    target: { count: 5, unit: "session" },
  },
  {
    task: "Attend sessions",
    note: "My own sessions do not count",
    target: { count: 9, unit: "session" },
  },
  { task: "Organisational travel", target: { count: 4, unit: "travel" } },
  { task: "Team meetings", fixed: "All meetings" },
  {
    task: "Sessions in my assigned region",
    note: "Only if I am assigned a region",
    fixed: "3 to 4 of my sessions",
  },
];

export const ROLES = [
  { key: "speaker", label: "Speaker", blurb: "Conduct and attend sessions", tasks: speaker },
  {
    key: "speaker-video",
    label: "Speaker and Video",
    blurb: "Sessions plus video content",
    tasks: [
      {
        task: "Record videos",
        note: "On education, career guidance and SDI Ummeed initiatives",
        target: { count: 12, unit: "video" },
      },
      ...speaker,
    ],
  },
  { key: "general", label: "General Member", blurb: "Attend, meet and travel", tasks: general },
  {
    key: "it",
    label: "IT and Digital",
    blurb: "Attendance system, website, CRM",
    tasks: [
      { task: "Build the attendance system", note: "First priority", fixed: "Live by 31 Dec 2026" },
      { task: "Develop the website", fixed: "Phase 1 and 2 in 2027" },
      { task: "Develop the CRM", note: "After the attendance system", fixed: "In 2027" },
      ...general,
    ],
  },
  {
    key: "deeni",
    label: "Deeni Tarbiyat",
    blurb: "Courses and coordination",
    tasks: [
      {
        task: "Develop and conduct courses",
        note: "Tajweed, Basic Arabic and Basic Islamic Development",
        target: { count: 3, unit: "course" },
      },
      { task: "Coordinate and monitor Deeni Tarbiyat", fixed: "Throughout the year" },
      ...general,
    ],
  },
  {
    key: "expansion",
    label: "Expansion and Ijtema",
    blurb: "Mumbai sessions and Ijtema ideas",
    tasks: [
      {
        task: "Arrange Mumbai sessions with local SDI teams",
        target: { count: 9, unit: "session", suffix: "joint target" },
      },
      {
        task: "Propose innovative ideas for the next Annual Ijtema",
        target: { count: 3, unit: "idea", suffix: "joint target" },
      },
      ...general,
    ],
  },
];

export const roleByKey = (k) => ROLES.find((r) => r.key === k);

export const COMMITMENT_OPTIONS = [
  { key: "speaking", label: "Speaking assignment", hint: "e.g. 2 extra sessions in schools" },
  { key: "it", label: "Help with IT", hint: "e.g. website content, attendance entry" },
  { key: "coordination", label: "Help with coordination", hint: "e.g. arrange venues, call participants" },
  {
    key: "faruqia",
    label: "Help with Faruqia Skill Development Center",
    hint: "e.g. teach a course, bring students",
  },
];

export const DETAIL_FIELDS = [
  { key: "name", label: "Full name", required: true, autoComplete: "name", type: "text" },
  { key: "mobile", label: "Mobile", required: true, autoComplete: "tel", type: "tel" },
  { key: "area", label: "Area", required: false, autoComplete: "address-level3", type: "text" },
  { key: "city", label: "City", required: false, autoComplete: "address-level2", type: "text" },
  { key: "branch", label: "Local SDI branch", required: false, autoComplete: "off", type: "text" },
  {
    key: "skills",
    label: "Profession or skills",
    required: false,
    autoComplete: "organization-title",
    type: "text",
  },
];

export const formatTarget = (t, value) => {
  if (!t.target) return t.fixed ?? "";
  const v = value ?? t.target.count;
  return `${v} ${t.target.unit}${v === 1 ? "" : "s"}`;
};
