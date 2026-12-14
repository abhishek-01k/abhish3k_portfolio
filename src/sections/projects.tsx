import Image from "next/image"
import Link from "next/link"

import { Fig, Fit, SectionHeader } from "@/src/components/blueprint"
import { Logo } from "@/src/components/media"
import { Reveal } from "@/src/components/motion/reveal"
import { PROJECTS_HEAD } from "@/src/config/constants"
import { PROJECTS, workHref, type Work } from "@/src/config/work"
import { GrowthSpark } from "@/src/sections/growth-chart"
import { cn, withBasePath } from "@/src/lib/utils"

/** The tile has its own hover transition, so the reveal moves a box around it. */
const Tile = ({ work }: { work: Work }) => (
  <Reveal
    className={cn(
      "flex min-w-0",
      work.featured ? "lg:col-span-3" : "lg:col-span-2"
    )}
  >
    <TileLink work={work} />
  </Reveal>
)

const TileLink = ({ work }: { work: Work }) => (
  <Link href={workHref(work)} className="tile card flex-1">
    <span
      className={cn(
        "relative block overflow-hidden border border-ink",
        work.featured ? "aspect-[16/10]" : "aspect-[16/10] lg:aspect-[16/6]"
      )}
    >
      <Image
        src={withBasePath(work.hero.src)}
        alt=""
        fill
        sizes={
          work.featured
            ? "(min-width: 1024px) 45vw, 92vw"
            : "(min-width: 1024px) 30vw, 92vw"
        }
        className="object-cover"
        style={{ objectPosition: work.thumbPosition ?? "top" }}
      />
    </span>
    <span aria-hidden className="tile-go">
      →
    </span>
    <span className="mt-5 flex items-center gap-3.5 px-2.5">
      {work.logo ? (
        <Logo
          src={work.logo}
          round={work.logoRound}
          fit={work.logoFit}
          position={work.logoPosition}
          className={work.featured ? "size-12" : "size-10"}
        />
      ) : null}
      <span className="min-w-0 flex-1">
        <Fit
          value={work.name}
          max={work.featured ? 44 : 34}
          maxMobile={32}
          numClassName="font-extrabold tracking-[-0.035em]"
        />
      </span>
    </span>
    <span className="mt-3 block px-2.5 text-base leading-snug text-ink/70 lg:text-[17px]">
      {work.line}
    </span>
    {work.tileStat ? (
      <span className="mt-auto flex items-end gap-3 px-2.5 pt-5">
        <span className="flex items-baseline gap-3">
          <b className="text-[34px] leading-none font-extrabold tracking-[-0.04em] whitespace-nowrap text-blue lg:text-[40px]">
            {work.tileStat.value}
          </b>
          <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-ink/70 uppercase lg:text-xs">
            {work.tileStat.label}
          </span>
        </span>
        {work.chart === "growth" ? (
          <GrowthSpark className="ml-auto max-w-[220px] min-w-0 flex-1" />
        ) : null}
      </span>
    ) : null}
  </Link>
)

/** 03. Projects as tiles: the two big ones, then three smaller. Each opens its project page. */
export const Projects = () => {
  const featured = PROJECTS.filter((w) => w.featured)
  const rest = PROJECTS.filter((w) => !w.featured)

  return (
    <section
      id="projects"
      data-nav="#projects"
      className="relative scroll-mt-16 border-b border-ink"
    >
      <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-[72px] lg:px-16 lg:pt-28 lg:pb-[120px]">
        <SectionHeader
          index="03"
          title={PROJECTS_HEAD.title}
          subtitle={PROJECTS_HEAD.subtitle}
        />

        <div className="mt-9 grid gap-[18px] md:grid-cols-2 lg:mt-16 lg:grid-cols-6">
          {featured.map((work) => (
            <Tile key={work.slug} work={work} />
          ))}
        </div>
        <div className="mt-[18px] grid gap-[18px] md:grid-cols-2 lg:grid-cols-6">
          {rest.map((work) => (
            <Tile key={work.slug} work={work} />
          ))}
        </div>
      </div>
      <Fig label="03" />
    </section>
  )
}
