/**
 * One entry per job or project. `kind: "work"` is a job: it shows in the Work
 * section on the landing page and has a page at /work/[slug]. `kind: "project"`
 * is something he built: it is a tile in the Projects section and has a page
 * at /projects/[slug]. Numbers come from docs/redesign/FACTS.md through
 * src/config/constants.ts. Do not add a number that is not in one of them.
 */
import type { BrandName } from "@/src/components/icons"
import {
  COURSEIT,
  PUSH_CHAIN,
  shownStats,
  STATS,
  TRIGGERFY,
  type Shot,
  type Stat,
} from "@/src/config/constants"

const CI = STATS.courseit
const TF = STATS.triggerfy

export type WorkBlock = {
  title: string
  /** 2 or 3 plain sentences. */
  body: string
  stat?: Stat
  shot?: Shot
}

export type Work = {
  /** A job goes in Work, something he built goes in Projects. */
  kind: "work" | "project"
  slug: string
  name: string
  /** Big tile on the first row of the landing page. */
  featured: boolean
  logo: string | null
  logoRound?: boolean
  logoFit?: "contain"
  logoPosition?: string
  line: string
  role: string
  dates: string
  href?: string
  site?: string
  hero: Shot
  thumbPosition?: string
  /** The one stat on the landing tile. */
  tileStat: Stat | null
  /** 3 or 4 headline numbers. Empty hides the row. */
  numbers: Stat[]
  /** Smaller numbers under the headline row. */
  more: Stat[]
  blocks: WorkBlock[]
  stack: { label: string; icon?: BrandName }[]
}

export const WORKS: Work[] = [
  {
    kind: "project",
    slug: "courseit",
    name: COURSEIT.name,
    featured: true,
    logo: COURSEIT.logo,
    line: COURSEIT.line,
    role: COURSEIT.role,
    dates: COURSEIT.dates,
    href: COURSEIT.href,
    site: COURSEIT.site,
    hero: COURSEIT.shots[0],
    tileStat: shownStats([CI.learners])[0] ?? null,
    numbers: shownStats([
      CI.learners,
      CI.courses,
      CI.hoursOfVideo,
      CI.quizQuestions,
    ]),
    more: shownStats([
      CI.biggestDay,
      CI.creatorsCovered,
      CI.dailyPlanUsers,
      CI.enrollments,
      CI.hoursLearned,
      CI.activeLearners,
    ]),
    blocks: [
      {
        title: "From a link to a course",
        body: `Paste a YouTube video or playlist. CourseIt reads the transcript and splits it into lessons, each with study notes and a quiz. ${COURSEIT.example.short} became ${COURSEIT.example.lessons} lessons.`,
        shot: {
          src: "/shots/courseit-karpathy.webp",
          alt: `CourseIt course built from ${COURSEIT.example.short}`,
          caption: "FIG. A · A real course",
          source: "courseit.xyz",
        },
      },
      {
        title: "A plan you can finish",
        body: `A short placement test skips the lessons you already know. The rest becomes a daily plan: this ${COURSEIT.example.length} video turns into ${COURSEIT.example.plan}.`,
        shot: {
          src: "/shots/courseit-karpathy-day2.webp",
          alt: "Day 2 of the daily plan for the same course",
          caption: "FIG. B · The daily plan",
          source: "courseit.xyz",
        },
      },
      {
        title: "Launch week",
        body: "CourseIt launched on 3 Nov 2026 with one Instagram reel and $0 in ads. Course builds broke on day 2. Two days later they were back at 99% success.",
      },
      {
        title: "Real customers",
        body: "CourseIt has paying customers in India and Canada. It was built at the Nebius x NVIDIA hackathon and accepted into NVIDIA Inception in Nov 2026.",
      },
    ],
    stack: [
      { label: "TypeScript", icon: "typescript" },
      { label: "Next.js", icon: "nextdotjs" },
      { label: "Node.js", icon: "nodedotjs" },
      { label: "PostgreSQL", icon: "postgresql" },
      { label: "Supabase", icon: "supabase" },
      { label: "Redis", icon: "redis" },
      { label: "LangGraph", icon: "langgraph" },
      { label: "Inngest" },
      { label: "GCP", icon: "googlecloud" },
    ],
  },
  {
    kind: "project",
    slug: "triggerfy",
    name: TRIGGERFY.name,
    featured: true,
    logo: TRIGGERFY.logo,
    logoRound: true,
    line: TRIGGERFY.line,
    role: TRIGGERFY.role,
    dates: TRIGGERFY.dates,
    href: TRIGGERFY.href,
    site: TRIGGERFY.site,
    hero: TRIGGERFY.shots[0],
    tileStat: shownStats([TF.dmsSent])[0] ?? null,
    numbers: shownStats([
      TF.dmsSent,
      TF.contactsCaptured,
      TF.linkClicks,
      TF.commentsReplied,
    ]),
    more: shownStats([TF.creators, TF.liveAutomations]),
    blocks: [
      {
        title: "Connected to Instagram",
        body: "Creators link their Instagram account through Meta's official API. Triggerfy listens for new comments and passed Meta's App Review.",
        shot: TRIGGERFY.shots[1],
      },
      {
        title: "Comment to DM to click",
        body: "When someone comments a keyword, Triggerfy sends them a DM with a link. Every click is tracked, so a creator can see which post led to a sale.",
      },
      {
        title: "An audience the creator owns",
        body: "Everyone who replies lands in an audience CRM. The creator keeps the contact, not only the follower count.",
      },
      {
        title: "Replies that do not repeat",
        body: "Gemini writes several versions of each reply, so no two people get the same message. Subscription billing is built in.",
      },
    ],
    stack: [
      { label: "Fastify", icon: "fastify" },
      { label: "PostgreSQL", icon: "postgresql" },
      { label: "Next.js", icon: "nextdotjs" },
      { label: "GCP", icon: "googlecloud" },
      { label: "Gemini", icon: "googlegemini" },
    ],
  },
  {
    kind: "work",
    slug: "push-chain",
    name: PUSH_CHAIN.name,
    featured: true,
    logo: PUSH_CHAIN.logo,
    line: PUSH_CHAIN.line,
    role: PUSH_CHAIN.role,
    dates: PUSH_CHAIN.dates,
    hero: PUSH_CHAIN.shots[0],
    tileStat: { value: "$16M+", label: "held at peak" },
    numbers: [
      { value: "4 years", label: "full-time" },
      { value: "1,000+", label: "monthly active users" },
      { value: "10,000+", label: "transactions a day" },
      { value: "$16M+", label: "held at peak" },
    ],
    more: [],
    blocks: [
      {
        title: "Ramenfi",
        body: "Ramenfi is a cross-chain exchange, the first one on Push Chain. People use it to swap tokens between chains in one place.",
        stat: { value: "1,000+", label: "monthly active users" },
        shot: {
          src: "/shots/ramenfi-still.webp",
          alt: "Ramenfi swap screen",
          caption: "FIG. A · Ramenfi",
          source: "demo still",
        },
      },
      {
        title: "Data indexer",
        body: "The indexer collects the exchange's data ahead of time, so a page does not have to ask for it piece by piece. Pages loaded much faster, with 70% fewer API calls.",
        stat: { value: "2.4s → under 300ms", label: "load time" },
      },
      {
        title: "Block explorer",
        body: "The block explorer is where anyone can look up what happened on the chain: a transaction, a block or an address.",
        stat: { value: "10,000+", label: "transactions a day" },
        shot: PUSH_CHAIN.shots[0],
      },
      {
        title: "Yield Farming V2",
        body: "Yield Farming V2 let people stake their tokens and earn rewards. They staked 9M PUSH plus 12k Uni-V2, at about 15% APY.",
        stat: { value: "$16M+", label: "held at peak" },
      },
      {
        title: "Push Wallet",
        body: "Push Wallet is a universal account for Push Chain: one account that works across its apps.",
        shot: PUSH_CHAIN.shots[2],
      },
    ],
    stack: [
      { label: "TypeScript", icon: "typescript" },
      { label: "React", icon: "react" },
      { label: "Node.js", icon: "nodedotjs" },
    ],
  },
  {
    kind: "project",
    slug: "fluxdev",
    name: "FluxDev",
    featured: false,
    logo: null,
    line: "An AI platform that turns a prompt into a working product.",
    role: "Builder",
    dates: "Side project",
    href: "https://www.fluxdev.live/",
    site: "fluxdev.live",
    hero: {
      src: "/shots/fluxdev-still.webp",
      alt: "FluxDev home page",
      caption: "FIG. A · Home",
      source: "fluxdev.live",
    },
    tileStat: null,
    numbers: [],
    more: [],
    blocks: [
      {
        title: "From a prompt to an app",
        body: "You describe what you want to build. FluxDev writes the code and shows a live preview you can open and share.",
      },
      {
        title: "A workspace per project",
        body: "Each project gets its own workspace, so the code, the preview and the history stay together.",
      },
      {
        title: "The plumbing is handled",
        body: "FluxDev looks after model credits, a database for each project and storage for the code, so the builder only thinks about the product.",
      },
    ],
    stack: [],
  },
  {
    kind: "project",
    slug: "omni-tutor",
    name: "Omni Tutor",
    featured: false,
    logo: "/brand/omnitutor-logo.webp",
    logoFit: "contain",
    line: "A multi-agent AI tutor that adapts to how you learn.",
    role: "Builder",
    dates: "Side project",
    href: "https://omnitutor.live/",
    site: "omnitutor.live",
    hero: {
      src: "/shots/omnitutor-still.webp",
      alt: "Omni Tutor home page",
      caption: "FIG. A · Home",
      source: "omnitutor.live",
    },
    tileStat: null,
    numbers: [],
    more: [],
    blocks: [
      {
        title: "Three agents, one tutor",
        body: "A planner agent decides what to teach next. A tutor agent explains it. An evaluator agent checks what you understood. They run together on LangGraph.",
      },
      {
        title: "A canvas, not a chat box",
        body: "Lessons appear on a canvas that changes as you learn, in place of one long chat thread.",
      },
      {
        title: "Roadmaps, quizzes, progress",
        body: "Omni Tutor builds a roadmap for a topic, adapts its quizzes to your answers and tracks your progress.",
      },
    ],
    stack: [
      { label: "LangGraph", icon: "langgraph" },
      { label: "Next.js", icon: "nextdotjs" },
      { label: "Supabase", icon: "supabase" },
      { label: "Vercel", icon: "vercel" },
    ],
  },
  {
    kind: "project",
    slug: "farfield",
    name: "Farfield",
    featured: false,
    logo: "/brand/farfield-logo.png",
    logoPosition: "50% 30%",
    line: "A social commerce storefront for Farcaster.",
    role: "Co-builder",
    dates: "Side project",
    href: "https://www.farfield.shop/",
    site: "farfield.shop",
    hero: {
      src: "/brand/farfield-logo.png",
      alt: "Farfield poster",
      caption: "FIG. A · Poster",
      source: "farfield.shop",
    },
    thumbPosition: "50% 30%",
    tileStat: null,
    numbers: [],
    more: [],
    blocks: [
      {
        title: "A store inside the feed",
        body: "Farfield is a storefront that lives inside Farcaster. People find a product in their feed and open it without leaving the app.",
      },
      {
        title: "Selling where the community is",
        body: "Sellers list products where their community already talks, so a post can lead straight to a purchase.",
      },
      {
        title: "Recognised by Base",
        body: "Farfield was named one of the top new consumer apps in the Onchain Summer Awards by Base.",
      },
    ],
    stack: [
      { label: "Farcaster", icon: "farcaster" },
      { label: "React", icon: "react" },
      { label: "TypeScript", icon: "typescript" },
    ],
  },
]

/** Jobs, newest first. */
export const JOBS = WORKS.filter((w) => w.kind === "work")
/** Things he built. */
export const PROJECTS = WORKS.filter((w) => w.kind === "project")

export const getWork = (slug: string) => WORKS.find((w) => w.slug === slug)

/** The entries that share a section, and so share previous and next links. */
export const groupOf = (work: Work) => (work.kind === "work" ? JOBS : PROJECTS)

export const GROUPS = {
  work: { base: "/work", anchor: "/#work", label: "Work", all: "All work" },
  project: {
    base: "/projects",
    anchor: "/#projects",
    label: "Projects",
    all: "All projects",
  },
} as const

export const workHref = (work: Pick<Work, "kind" | "slug">) =>
  `${GROUPS[work.kind].base}/${work.slug}`
