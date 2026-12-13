/**
 * All copy and numbers on the site live here.
 * Source of truth: docs/redesign/FACTS.md. Do not add a number that is not in it.
 */

export const SITE = {
  name: "Abhishek Kumar",
  firstName: "Abhishek",
  lastName: "Kumar",
  handle: "abhish3k",
  domain: "abhish3k.xyz",
  url: "https://www.abhish3k.xyz",
  role: "Software Engineer, Full-Stack & AI",
  title: "Abhishek Kumar · Software Engineer, Full-Stack & AI",
  description:
    "Software engineer, full-stack and AI. Co-founder and lead engineer of CourseIt: 5,000+ learners in the first 2 weeks. 4 years at Push Chain. 10x hackathon winner.",
  openTo: "Open to SDE, AI Engineer, FDE roles",
  proof: "CourseIt: 5,000+ learners in 2 weeks · ex-Push Chain",
  location: "Bangalore",
  timezone: "Asia/Kolkata",
  email: "abhishek@triggerfy.xyz",
  socials: [
    { label: "GitHub", href: "https://github.com/abhishek-01k" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/abhishek-01k/" },
    { label: "X", href: "https://x.com/abhish_3k" },
  ],
}

export const NAV = [
  { label: "Work", href: "#work" },
  { label: "Journey", href: "#journey" },
  { label: "Wins", href: "#wins" },
  { label: "Contact", href: "#contact" },
]

/**
 * CONFIRM items from FACTS.md. Change a value here and the site follows.
 * - `show: false` or `null` renders a small dashed box in development and
 *   nothing in production.
 */
export const CONFIRM = {
  /** Latest known (admin, 8 Dec). When shown it replaces the "biggest day" stat. */
  courseitLearnersToday: {
    show: false,
    value: "7,200+",
    label: "learners today",
  },
  /** Resume-only on LinkedIn. Set show to true once he wants them public. */
  triggerfyUsage: {
    show: false,
    stats: [
      { value: "23,000+", label: "DMs sent" },
      { value: "14,000+", label: "contacts captured" },
      { value: "6,700+", label: "link clicks" },
    ],
  },
  /** 960 on 27 Nov 2026. Update to the current count. */
  linkedinFollowers: { show: true, value: 960, label: "LinkedIn followers" },
  /** Sources disagree (20k, 97k, 100k+). Set a string once confirmed. */
  instagramReelViews: null as string | null,
  instagramFollowers: null as string | null,
  threadsFollowers: null as string | null,
}

export type Stat = { value: string; label: string }

export const COURSEIT = {
  name: "CourseIt",
  role: "Co-founder & Lead Engineer",
  url: "youtube.com/playlist?list=…",
  counter: { value: 5000, suffix: "+", label: "learners in 2 weeks" },
  stats: [
    { value: "420+", label: "courses" },
    { value: "39,000+", label: "quiz questions" },
    CONFIRM.courseitLearnersToday.show
      ? {
          value: CONFIRM.courseitLearnersToday.value,
          label: CONFIRM.courseitLearnersToday.label,
        }
      : { value: "1,219", label: "learners, biggest day" },
  ] satisfies Stat[],
  pipeline: {
    title: "Under the hood",
    line: ["one link in,", "one course out"],
    dimension: "About 1 minute per course",
    steps: [
      { word: "YouTube", tool: "" },
      { word: "Transcript", tool: "Supadata" },
      { word: "Jobs", tool: "Inngest" },
      { word: "Search", tool: "Tavily" },
      { word: "Lessons", tool: "NVIDIA Nemotron via Nebius" },
      { word: "Course", tool: "" },
    ],
    detail: [
      { text: "Launch day", bad: false },
      { text: "Day 2: builds broke", bad: true },
      { text: "Two days later: 99% success", bad: false },
    ],
    stat: { value: "99%", label: "build success" } satisfies Stat,
  },
}

export const PUSH_CHAIN = {
  name: "Push Chain",
  role: "Software Engineer,",
  years: "4 years",
  marquee: ["Push Chain", "four years"],
  cards: [
    { name: "Ramenfi", metric: "1,000+", label: "monthly active users" },
    {
      name: "Data indexer",
      metric: "2.4s → under 300ms",
      label: "Median load time",
      dimension: true,
    },
    { name: "Block explorer", metric: "10,000+", label: "transactions a day" },
    { name: "Yield Farming V2", metric: "$16M+", label: "held at peak" },
    { name: "Push Wallet", metric: null, label: "universal account" },
  ] as {
    name: string
    metric: string | null
    label: string
    dimension?: boolean
  }[],
}

export const TRIGGERFY = {
  name: "Triggerfy",
  line: "a creator economy platform",
  steps: ["Comment", "DM", "Click", "CRM"],
  stack: ["Fastify", "PostgreSQL", "Next.js", "Gemini"],
  stats: (CONFIRM.triggerfyUsage.show
    ? CONFIRM.triggerfyUsage.stats
    : []) satisfies Stat[],
}

export const JOURNEY = {
  title: "Building in public",
  line: "the content journey",
  axis: "impressions",
  /** Heights are to scale with impressions. x positions are illustrative. */
  posts: [
    { impressions: "86.7k", hook: "YC and EdTech" },
    { impressions: "54k", hook: "“A stranger paid $19”" },
    { impressions: "9k", hook: "Sahayak, AI for Bharat" },
  ],
  marker: "8 Dec 2026: daily posts",
}

export const MORE = {
  title: "More builds",
  line: "side projects and hackathon work",
}

export const PROJECTS = [
  {
    name: "Omni Tutor",
    line: "Multi-agent tutor on LangGraph",
    href: "https://omnitutor.live/",
  },
  {
    name: "FluxDev",
    line: "AI product-building platform",
    href: "https://www.fluxdev.live/",
  },
  {
    name: "Farfield",
    line: "Social commerce for Farcaster",
    href: "https://www.farfield.shop/",
  },
]

export const WINS = {
  count: "10x",
  line: "hackathon winner",
  cards: [
    { title: "BNB Chain", tag: "Winner" },
    { title: "Circle ProDev", tag: "Winner" },
    { title: "ETH SEA", tag: "Finalist" },
    { title: "NVIDIA Inception", tag: "Accepted" },
  ],
  /** Unnamed wins still to confirm. Shown as dashed cards in development only. */
  placeholders: 2,
}

export const CONTACT = {
  lead: "Let's",
  accent: "talk",
  timeLabel: "Bangalore",
}
