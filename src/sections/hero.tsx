import Image from "next/image"

import { Fig, RolesPill } from "@/src/components/blueprint"
import { GridTint } from "@/src/components/grid-tint"
import { Logo } from "@/src/components/media"
import { Magnetic } from "@/src/components/motion/magnetic"
import { COURSEIT, PUSH_CHAIN, SITE, TRIGGERFY } from "@/src/config/constants"
import { withBasePath } from "@/src/lib/utils"

const BUILT = [COURSEIT, TRIGGERFY, PUSH_CHAIN]

const Letters = ({ text, from = 0 }: { text: string; from?: number }) =>
  text.split("").map((ch, i) => (
    <span
      key={i}
      className="ch"
      style={{ "--i": from + i } as React.CSSProperties}
    >
      {ch}
    </span>
  ))

/** F1. Name snaps onto the grid, the construction circle draws around the photo, cells tint under the cursor. */
export const Hero = () => (
  <section
    data-nav=""
    className="relative isolate overflow-hidden border-b border-ink"
  >
    <GridTint anchor="[data-construction]" />

    <div className="relative z-10 mx-auto flex min-h-[calc(100svh-64px)] max-w-[1440px] flex-col px-5 pb-12 lg:min-h-[max(calc(100svh-64px),calc(120px+min(52.64vw,758px)))] lg:px-16 lg:pb-16">
      <div className="flex justify-end pt-5">
        <RolesPill className="hero-rise">{SITE.openTo}</RolesPill>
      </div>

      <h1
        aria-label={SITE.name}
        className="hero-name mt-10 font-extrabold whitespace-nowrap lg:mt-6"
      >
        <span aria-hidden className="l1 block">
          <Letters text={SITE.firstName} />
        </span>
        <span
          aria-hidden
          className="l2 block font-serif font-normal text-blue italic"
        >
          <Letters text={SITE.lastName} from={SITE.firstName.length} />
        </span>
      </h1>

      {/*
        The construction drawing with the photo in its circle. Below 1024px it
        sits in the flow between the name and the role, so no text runs over
        the photo. From 1024px it is pinned to the right, behind the end of
        the name, and it scales and moves down with the name: the letters
        cross only the wall in the top left of the photo and stop short of
        the face. The hero grows when it must, so the circle stays clear of
        the buttons.
      */}
      <div
        data-construction
        data-overflow-ok
        className="pointer-events-none relative -mt-2 -mb-6 ml-auto aspect-square w-full max-w-[360px] sm:max-w-[460px] lg:absolute lg:top-[calc(80px+min(8.2vw,118px))] lg:right-[max(-6vw,-72px)] lg:-z-10 lg:m-0 lg:size-[min(44.44vw,640px)] lg:max-w-none"
      >
        <div className="hero-fade absolute inset-[13.64%] overflow-hidden rounded-full">
          <Image
            src={withBasePath(SITE.photo)}
            alt={`Portrait of ${SITE.name}`}
            fill
            priority
            sizes="(min-width: 1024px) min(33vw, 466px), (min-width: 640px) 335px, 262px"
            className="object-cover object-top"
          />
        </div>
        <svg
          aria-hidden
          viewBox="0 0 704 704"
          className="absolute inset-0 size-full"
          fill="none"
          stroke="var(--color-blue)"
          strokeWidth="1"
        >
          <circle
            className="hero-draw"
            pathLength={100}
            cx="352"
            cy="352"
            r="256"
            transform="rotate(-90 352 352)"
          />
          <circle
            className="hero-fade"
            cx="352"
            cy="352"
            r="351"
            strokeDasharray="4 8"
          />
          {/* the centre lines stop at the circle, so they do not cross the photo */}
          <g className="hero-fade" strokeDasharray="22 6 3 6">
            <line x1="0" y1="352" x2="96" y2="352" />
            <line x1="608" y1="352" x2="704" y2="352" />
            <line x1="352" y1="0" x2="352" y2="96" />
            <line x1="352" y1="608" x2="352" y2="704" />
          </g>
        </svg>
      </div>

      <div className="mt-auto flex flex-col justify-between gap-8 pt-12 lg:flex-row lg:items-end">
        <div>
          <p
            className="hero-rise text-2xl leading-tight font-medium tracking-[-0.02em] sm:text-4xl"
            style={{ "--d": "1.7s" } as React.CSSProperties}
          >
            {SITE.role}
          </p>
          <p
            className="hero-rise mt-4 flex items-center gap-2.5 font-mono text-xs font-medium sm:text-[15px]"
            style={{ "--d": "1.9s" } as React.CSSProperties}
          >
            <Logo src={COURSEIT.logo} className="size-[22px]" />
            {SITE.proof}
          </p>
          <ul
            className="hero-rise mt-[18px] flex flex-wrap items-center gap-x-5 gap-y-2.5 font-mono text-xs font-medium text-ink/70"
            style={{ "--d": "2s" } as React.CSSProperties}
          >
            {BUILT.map((item) => (
              <li key={item.name} className="inline-flex items-center gap-2">
                <Logo
                  src={item.logo}
                  round={"logoRound" in item}
                  className="size-5"
                />
                {item.name}
              </li>
            ))}
          </ul>
        </div>
        <div
          className="hero-rise flex flex-col gap-3 sm:flex-row"
          style={{ "--d": "2.1s" } as React.CSSProperties}
        >
          <Magnetic className="block sm:inline-block">
            <a href="#work" className="btn btn-primary w-full">
              See the work ↓
            </a>
          </Magnetic>
          <Magnetic className="block sm:inline-block">
            <a href={`mailto:${SITE.email}`} className="btn w-full">
              Email me
            </a>
          </Magnetic>
        </div>
      </div>
    </div>
    <Fig label="00" />
  </section>
)
