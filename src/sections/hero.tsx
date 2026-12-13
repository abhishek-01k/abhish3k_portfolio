import { Fig, RolesPill } from "@/src/components/blueprint"
import { GridTint } from "@/src/components/grid-tint"
import { Magnetic } from "@/src/components/motion/magnetic"
import { SITE } from "@/src/config/constants"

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

/** F1. Name snaps onto the grid, construction circle draws, cells tint under the cursor. */
export const Hero = () => (
  <section data-nav="" className="relative isolate overflow-hidden">
    <GridTint anchor="[data-construction]" />

    <svg
      aria-hidden
      data-construction
      viewBox="0 0 704 704"
      className="pointer-events-none absolute top-24 -right-24 z-0 size-[400px] sm:size-[560px] lg:top-10 lg:right-[max(-64px,calc(50vw-800px))] lg:size-[704px]"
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
      <g className="hero-fade" strokeDasharray="22 6 3 6">
        <line x1="0" y1="352" x2="704" y2="352" />
        <line x1="352" y1="0" x2="352" y2="704" />
      </g>
    </svg>

    <div className="relative z-10 mx-auto flex min-h-[calc(100svh-64px)] max-w-[1440px] flex-col px-5 pb-12 lg:px-16 lg:pb-16">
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

      <div className="mt-auto flex flex-col justify-between gap-8 pt-12 lg:flex-row lg:items-end">
        <div>
          <p
            className="hero-rise text-2xl leading-tight font-medium tracking-[-0.02em] sm:text-4xl"
            style={{ "--d": "1.7s" } as React.CSSProperties}
          >
            {SITE.role}
          </p>
          <p
            className="hero-rise mt-4 flex items-start gap-2.5 font-mono text-xs font-medium sm:text-[15px]"
            style={{ "--d": "1.9s" } as React.CSSProperties}
          >
            <i className="mt-[0.45em] size-[7px] shrink-0 bg-blue" />
            {SITE.proof}
          </p>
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
    <Fig n={1} />
  </section>
)
