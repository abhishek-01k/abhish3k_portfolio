import Image from "next/image"

import {
  Reveal,
  RevealGroup,
  RevealWords,
} from "@/src/components/motion/reveal"
import { cn, withBasePath } from "@/src/lib/utils"

/** Square product logo in a hairline box. Keeps its own brand colours. */
export const Logo = ({
  src,
  alt = "",
  fit = "cover",
  position,
  round = false,
  className,
}: {
  src: string
  alt?: string
  fit?: "cover" | "contain"
  position?: string
  round?: boolean
  className?: string
}) => (
  <span
    // a round logo is the zoomed-in mark cropped by this box, on purpose
    data-overflow-ok={round ? "" : undefined}
    className={cn(
      "relative block size-11 shrink-0 overflow-hidden border border-ink bg-paper",
      round && "rounded-full",
      className
    )}
  >
    <Image
      src={withBasePath(src)}
      alt={alt}
      fill
      sizes="96px"
      unoptimized={src.endsWith(".svg")}
      className={cn(
        fit === "contain" ? "object-contain p-1.5" : "object-cover",
        round && "scale-150"
      )}
      style={position ? { objectPosition: position } : undefined}
    />
  </span>
)

/** The thin blueprint frame every picture sits in: corner ticks and a FIG caption. */
export const Frame = ({
  caption,
  source,
  free = false,
  className,
  children,
}: {
  caption: string
  source: string
  /** The content sets the height. Without it the frame is 16:10. */
  free?: boolean
  className?: string
  children: React.ReactNode
}) => (
  <figure className={cn("card p-2.5", className)}>
    <div
      className={cn(
        "relative overflow-hidden border border-ink",
        !free && "aspect-[16/10]"
      )}
    >
      {children}
    </div>
    <figcaption className="mt-2 flex justify-between gap-2.5 font-mono text-[10.5px] font-medium tracking-[0.08em] text-ink/70 uppercase">
      <span>{caption}</span>
      <span>{source}</span>
    </figcaption>
  </figure>
)

/** A real screenshot or product image in the blueprint frame. */
export const Shot = ({
  src,
  alt,
  caption,
  source,
  fit = "cover",
  position = "top",
  priority = false,
  className,
}: {
  src: string
  alt: string
  caption: string
  source: string
  fit?: "cover" | "contain"
  position?: string
  priority?: boolean
  className?: string
}) => (
  <Frame caption={caption} source={source} className={className}>
    <Image
      src={withBasePath(src)}
      alt={alt}
      fill
      sizes="(min-width: 1024px) 45vw, 92vw"
      priority={priority}
      className={fit === "contain" ? "object-contain" : "object-cover"}
      style={{ objectPosition: fit === "contain" ? "center" : position }}
    />
  </Frame>
)

/** Context first: every case study opens with what it is, before any animation. */
export const CaseHeader = ({
  label,
  name,
  logo,
  logoRound = false,
  logoFit,
  logoPosition,
  line,
  role,
  dates,
  href,
  site,
}: {
  label: string
  name: string
  logo: string | null
  logoRound?: boolean
  logoFit?: "contain"
  logoPosition?: string
  line: string
  role: string
  dates: string
  href?: string
  site?: string
}) => (
  <RevealGroup>
    <Reveal
      as="p"
      className="font-mono text-[13px] font-medium tracking-[0.1em] text-blue uppercase"
    >
      {label}
    </Reveal>
    <div className="mt-4 flex items-center gap-3.5 lg:gap-6">
      {logo ? (
        <Reveal as="span" className="shrink-0">
          <Logo
            src={logo}
            round={logoRound}
            fit={logoFit}
            position={logoPosition}
            className="size-12 sm:size-16 lg:size-24"
          />
        </Reveal>
      ) : null}
      <RevealWords
        as="h1"
        text={name}
        className="text-[12.5vw] leading-[0.9] font-extrabold tracking-[-0.05em] sm:text-[88px] lg:text-[132px]"
      />
    </div>
    <Reveal
      as="p"
      className="mt-4 max-w-[980px] text-[23px] leading-tight font-medium tracking-[-0.02em] lg:mt-[22px] lg:text-[32px]"
    >
      {line}
    </Reveal>
    <Reveal
      as="p"
      className="mt-5 flex flex-wrap items-center gap-x-3.5 gap-y-2 font-mono text-[12.5px] font-medium text-ink/70 lg:text-sm"
    >
      <span className="text-ink">{role}</span>
      <span aria-hidden>·</span>
      <span>{dates}</span>
      {href && site ? (
        <>
          <span aria-hidden>·</span>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center text-blue hover:text-deep"
          >
            <span className="border-b border-current">{site} ↗</span>
          </a>
        </>
      ) : null}
    </Reveal>
  </RevealGroup>
)
