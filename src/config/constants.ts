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
  /** 4:5 portrait for About, square crop for the nav avatar and the OG image. */
  photo: "/brand/abhishek.webp",
  avatar: "/brand/abhishek-avatar.jpg",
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
  /** 960 on 27 Nov 2026. Update to the current count. */
  linkedinFollowers: { show: true, value: 960, label: "LinkedIn followers" },
  /** 7,574 on 13 Dec 2026 (Triggerfy dashboard). Update to the current count. */
  instagramFollowers: "7,500+",
  /** Not in FACTS.md. Change once he confirms his title at Triggerfy. */
  triggerfyRole: "Builder",
  threadsFollowers: null as string | null,
}

export type Stat = { value: string; label: string }

/**
 * Admin numbers, from the "Admin numbers" section of docs/redesign/FACTS.md
 * (13 Dec 2026). Update a value here and every page follows.
 * A `null` value hides that stat: never guess a number.
 */
export const STATS = {
  courseit: {
    learners: { value: "7,600+", label: "learners" },
    courses: { value: "420+", label: "courses built" },
    hoursOfVideo: { value: "2,600+", label: "hours of video" },
    quizQuestions: { value: "39,000+", label: "quiz questions" },
    /** Not in FACTS.md yet. */
    dailyPlanUsers: { value: null, label: "daily-plan users" },
    creatorsCovered: { value: "245+", label: "creators covered" },
    biggestDay: { value: "1,219", label: "learners, biggest day" },
    enrollments: { value: "5,900+", label: "enrollments" },
    hoursLearned: { value: "950+", label: "hours learned" },
    activeLearners: { value: "4,500+", label: "active, last 30 days" },
  },
  triggerfy: {
    dmsSent: { value: "23,000+", label: "DMs sent" },
    contactsCaptured: { value: "14,000+", label: "contacts captured" },
    linkClicks: { value: "6,700+", label: "link clicks" },
    commentsReplied: { value: "14,000+", label: "comments replied" },
    creators: { value: "20+", label: "creators" },
    liveAutomations: { value: "70+", label: "live automations" },
  },
} satisfies Record<
  string,
  Record<string, { value: string | null; label: string }>
>

/** Keeps only the stats that have a value. */
export const shownStats = (
  stats: { value: string | null; label: string }[]
): Stat[] => stats.filter((stat): stat is Stat => stat.value !== null)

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
  /**
   * A real public course, used in the story animation and on the project page.
   * Facts and URLs are recorded in docs/redesign/COURSEIT-EXAMPLE.md.
   */
  example: {
    author: "Andrej Karpathy",
    title:
      "The spelled-out intro to neural networks and backpropagation: building micrograd",
    short: "Karpathy's micrograd video",
    source: "youtube.com/watch?v=VMj-3S1tku0",
    sourceHref: "https://www.youtube.com/watch?v=VMj-3S1tku0",
    courseHref:
      "https://www.courseit.xyz/courses/the-spelled-out-intro-to-neural-networks-and-mck3",
    lessons: 14,
    length: "2h 26m",
    plan: "2 days at 90 min a day",
    days: [
      { label: "Day 1", lessons: 9 },
      { label: "Day 2", lessons: 5 },
    ],
    /** The first four lesson titles, as they appear on the course page. */
    firstLessons: [
      { title: "Course Introduction and Micrograd Overview", length: "8m" },
      { title: "Intuition for Derivatives and Gradients", length: "11m" },
      {
        title: "Building the Value Object and Expression Graph",
        length: "13m",
      },
      { title: "Manual Backpropagation: Simple Expression", length: "19m" },
    ],
  },
  counter: { value: 5000, suffix: "+", label: "learners in 2 weeks" },
  /** Under the counter in the story. */
  stats: shownStats([
    STATS.courseit.courses,
    STATS.courseit.quizQuestions,
    STATS.courseit.biggestDay,
  ]),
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

export type Win = {
  title: string
  tag: string
  /** Project name, then the prize or track, when it could be verified. */
  detail?: string
  /** Where the win can be checked. */
  href?: string
  icon?: "ethereum" | "bitcoin" | "bnbchain" | "circle" | "nvidia"
}

/**
 * Wins and programs from the resume. `detail` and `href` are only set where
 * the project and prize were found on the public ETHGlobal showcase (through
 * its Medalist index) or on the GitHub profile README. No prize is invented.
 */
export const WINS = {
  title: "Wins",
  count: "10x",
  line: "hackathon winner",
  cards: [
    {
      title: "ETHGlobal Prague",
      tag: "Winner",
      detail: "ChainFlash Pro · 1inch and Yellow prizes",
      href: "https://ethglobal.com/showcase/chainflash-pro-tpwb3",
      icon: "ethereum",
    },
    {
      title: "ETHGlobal Singapore",
      tag: "Winner",
      detail: "XChain Investments · 1inch and Sign Protocol prizes",
      href: "https://ethglobal.com/showcase/xchain-investments-4fu2t",
      icon: "ethereum",
    },
    {
      title: "ETHGlobal Bangkok",
      tag: "Winner",
      detail: "Defi Simplify · Polygon AggLayer prize",
      href: "https://ethglobal.com/showcase/defi-simplify-ocinu",
      icon: "ethereum",
    },
    {
      title: "Encode Bitcoin",
      tag: "3 prizes",
      detail: "One-click BTC Investments · BOB and Rootstock",
      href: "https://github.com/abhishek-01k",
      icon: "bitcoin",
    },
    {
      title: "BNB Chain Bangkok",
      tag: "Winner",
      detail: "TradeX",
      href: "https://github.com/abhishek-01k",
      icon: "bnbchain",
    },
    {
      title: "Circle ProDev",
      tag: "Winner",
      href: "https://github.com/abhishek-01k",
      icon: "circle",
    },
    {
      title: "ETH SEA",
      tag: "Finalist",
      detail: "ZK MultiPlayer Card Game",
      href: "https://medalist.build/builders/abhishek-01k",
      icon: "ethereum",
    },
    {
      title: "Nebius x NVIDIA",
      tag: "Built CourseIt",
      detail: "Hackathon",
      icon: "nvidia",
    },
    {
      title: "NVIDIA Inception",
      tag: "Accepted",
      detail: "CourseIt · Nov 2026",
      icon: "nvidia",
    },
    { title: "Base Fellowship", tag: "Alumnus" },
  ] satisfies Win[] as Win[],
}

export const CONTACT = {
  title: "Contact",
  subtitle: "one email away",
  lead: "Let's",
  accent: "talk",
  timeLabel: "Bangalore",
}

/** Jobs. The rows come from the `kind: "work"` entries in src/config/work.ts. */
export const WORK = {
  title: "Work",
  subtitle: "where I have worked",
  storiesLabel: "what I built there",
  more: "More on",
}

/** Things he built. The tiles come from the `kind: "project"` entries. */
export const PROJECTS_HEAD = {
  title: "Projects",
  subtitle: "what I have built",
}

export const FOOTER = {
  year: "2026",
  top: "Back to top",
}
