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
    { label: "Instagram", href: "https://www.instagram.com/why_singh_why/" },
  ],
}

export const NAV = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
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
  /** About 6,900 around 4 Dec 2026. Update to the current count. */
  instagramFollowers: "6,900+",
  /** Not in FACTS.md. Change once he confirms his title at Triggerfy. */
  triggerfyRole: "Builder",
  threadsFollowers: null as string | null,
}

export type Stat = { value: string; label: string }

/** Images live in public/brand. Screenshots keep their own colours. */
export type Shot = { src: string; alt: string; caption: string; source: string }

export const ABOUT = {
  title: "About",
  subtitle: "who is behind this",
  /** Plain text and emphasised runs, in order. */
  lede: [
    { text: "I am a software engineer who builds " },
    { text: "full-stack and AI", em: true },
    { text: " products. After 4 years at Push Chain, I am now building " },
    { text: "CourseIt", em: true },
    { text: " and " },
    { text: "Triggerfy", em: true },
    { text: "." },
  ],
  facts: [
    { value: "B.Tech", label: "DTU", icon: "cap" },
    { value: "4 years", label: "at Push Chain", icon: "clock" },
    { value: "10x", label: "hackathon winner", icon: "trophy" },
    { value: "Bangalore", label: "based in", icon: "pin" },
  ] as const,
  doTitle: "What I do",
  does: [
    { title: "Full-stack", line: "Web apps, from database to interface" },
    { title: "AI products", line: "LLM pipelines and multi-agent tutors" },
    { title: "On-chain", line: "DeFi apps, wallets and explorers" },
  ],
  stack: [
    { icon: "nextdotjs", label: "Next.js" },
    { icon: "typescript", label: "TypeScript" },
    { icon: "nodedotjs", label: "Node.js" },
    { icon: "fastify", label: "Fastify" },
    { icon: "postgresql", label: "PostgreSQL" },
    { icon: "python", label: "Python" },
    { icon: "langgraph", label: "LangGraph" },
    { icon: "googlecloud", label: "GCP" },
    { icon: "solidity", label: "Solidity" },
  ] as const,
}

export const COURSEIT = {
  name: "CourseIt",
  id: "courseit",
  label: "02.1 / Work",
  logo: "/brand/courseit-logo.svg",
  href: "https://www.courseit.xyz",
  site: "courseit.xyz",
  dates: "Oct 2026 to now",
  line: "Turns any YouTube playlist into a structured course in about a minute.",
  shots: [
    {
      src: "/shots/courseit-home.webp",
      alt: "CourseIt home page",
      caption: "FIG. 02.1 A · Home",
      source: "courseit.xyz",
    },
    {
      src: "/shots/courseit-course.webp",
      alt: "A CourseIt course page with its daily plan",
      caption: "FIG. 02.1 B · A course",
      source: "courseit.xyz",
    },
  ] satisfies Shot[],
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
  id: "pushchain",
  label: "02.3 / Work",
  logo: "/brand/push-chain-logo.svg",
  dates: "Jul 2022 to Jul 2026",
  line: "A Web3 communication protocol. I built its exchange, indexer, explorer and wallet.",
  shots: [
    {
      src: "/shots/push-explorer.webp",
      alt: "Push Chain block explorer",
      caption: "FIG. 02.3 A · Explorer",
      source: "screenshot",
    },
    {
      src: "/shots/push-rewards.webp",
      alt: "Push Chain rewards portal",
      caption: "FIG. 02.3 B · Rewards",
      source: "screenshot",
    },
    {
      src: "/shots/push-wallet.webp",
      alt: "Push Wallet",
      caption: "FIG. 02.3 C · Wallet",
      source: "screenshot",
    },
  ] satisfies Shot[],
  role: "Software Engineer",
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
  id: "triggerfy",
  label: "02.2 / Work",
  logo: "/brand/triggerfy-logo.png",
  /** The live site shows this mark in a circle, zoomed in. */
  logoRound: true,
  href: "https://triggerfy.xyz",
  site: "triggerfy.xyz",
  role: CONFIRM.triggerfyRole,
  dates: "Sep 2026 to now",
  line: "Turns Instagram comments into DMs, contacts and sales.",
  shots: [
    {
      src: "/shots/triggerfy-home.webp",
      alt: "Triggerfy home page",
      caption: "FIG. 02.2 A · Home",
      source: "triggerfy.xyz",
    },
    {
      src: "/shots/triggerfy-features.webp",
      alt: "Triggerfy features page",
      caption: "FIG. 02.2 B · Features",
      source: "triggerfy.xyz",
    },
  ] satisfies Shot[],
  steps: ["Comment", "DM", "Click", "CRM"],
  stack: ["Fastify", "PostgreSQL", "Next.js", "Gemini"],
  stats: (CONFIRM.triggerfyUsage.show
    ? CONFIRM.triggerfyUsage.stats
    : []) satisfies Stat[],
}

export const JOURNEY = {
  title: "Building in public",
  line: "the content journey",
  arc: ["Engineer", "Builds in public", "Audience"],
  linkedin: {
    name: "LinkedIn",
    note: "top posts, impressions",
    axis: "impressions",
    /** Heights are to scale with impressions. x positions are illustrative. */
    posts: [
      { impressions: "86.7k", hook: "YC and EdTech" },
      { impressions: "54k", hook: "“A stranger paid $19”" },
      { impressions: "9k", hook: "Sahayak, AI for Bharat" },
      { impressions: "7.6k", hook: "Claude Code" },
    ],
    marker: "8 Dec 2026: daily posts",
  },
  instagram: {
    name: "Instagram",
    handle: "@why_singh_why",
    href: "https://www.instagram.com/why_singh_why/",
    stats: [
      { value: "1M+", label: "reel views" },
      { value: "8,000+", label: "follows from reels" },
      { value: CONFIRM.instagramFollowers, label: "followers" },
    ] satisfies Stat[],
    reels: [
      {
        views: "138k",
        title: "CourseIt launch reel",
        src: "/shots/reel-courseit-launch.webp",
      },
      {
        views: "162k",
        title: "Krish Naik course reel",
        src: "/shots/reel-krish-naik.webp",
      },
    ],
  },
}

export const MORE = {
  title: "Projects",
  line: "side projects and hackathon work",
}

export const PROJECTS: {
  name: string
  line: string
  href: string
  thumb: string
  thumbPosition?: string
  logo: string | null
  logoFit?: "contain"
}[] = [
  {
    name: "FluxDev",
    line: "AI product-building platform",
    href: "https://www.fluxdev.live/",
    thumb: "/shots/fluxdev-still.webp",
    logo: null,
  },
  {
    name: "Omni Tutor",
    line: "Multi-agent tutor on LangGraph",
    href: "https://omnitutor.live/",
    thumb: "/shots/omnitutor-still.webp",
    logo: "/brand/omnitutor-logo.webp",
    logoFit: "contain",
  },
  {
    name: "Farfield",
    line: "Social commerce for Farcaster",
    href: "https://www.farfield.shop/",
    thumb: "/brand/farfield-logo.png",
    thumbPosition: "50% 30%",
    logo: "/brand/farfield-logo.png",
  },
]

export const WINS = {
  title: "Wins",
  count: "10x",
  line: "hackathon winner",
  cards: [
    { title: "BNB Chain", tag: "Winner", icon: "bnbchain" },
    { title: "Circle ProDev", tag: "Winner", icon: "circle" },
    { title: "ETH SEA", tag: "Finalist", icon: "ethereum" },
    { title: "NVIDIA Inception", tag: "Accepted", icon: "nvidia" },
  ] as const,
  /** Unnamed wins still to confirm. Shown as dashed cards in development only. */
  placeholders: 2,
}

export const CONTACT = {
  title: "Contact",
  subtitle: "one email away",
  lead: "Let's",
  accent: "talk",
  timeLabel: "Bangalore",
}

/** 02 Work: the experience timeline. Each row links to its case study. */
export const WORK = {
  title: "Work",
  subtitle: "where I have built",
  rows: [
    {
      id: COURSEIT.id,
      name: COURSEIT.name,
      logo: COURSEIT.logo,
      logoRound: false,
      role: COURSEIT.role,
      dates: COURSEIT.dates,
      what: "Turns any YouTube playlist into a structured course with quizzes.",
      stat: { value: "5,000+", label: "learners in 2 weeks" } as Stat | null,
      chips: [] as string[],
      current: true,
    },
    {
      id: TRIGGERFY.id,
      name: TRIGGERFY.name,
      logo: TRIGGERFY.logo,
      logoRound: true,
      role: TRIGGERFY.role,
      dates: TRIGGERFY.dates,
      what: TRIGGERFY.line,
      stat: (CONFIRM.triggerfyUsage.show
        ? CONFIRM.triggerfyUsage.stats[0]
        : null) as Stat | null,
      chips: TRIGGERFY.stack,
      current: true,
    },
    {
      id: PUSH_CHAIN.id,
      name: PUSH_CHAIN.name,
      logo: PUSH_CHAIN.logo,
      logoRound: false,
      role: PUSH_CHAIN.role,
      dates: PUSH_CHAIN.dates,
      what: "Web3 communication protocol.",
      stat: { value: "$16M+", label: "held at peak" } as Stat | null,
      chips: [] as string[],
      current: false,
    },
  ],
}

export const FOOTER = {
  year: "2026",
  top: "Back to top",
}
