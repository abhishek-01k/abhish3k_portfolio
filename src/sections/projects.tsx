"use client"

import Image from "next/image"

import { Fig, SectionHeader } from "@/src/components/blueprint"
import { Logo } from "@/src/components/media"
import { MORE, PROJECTS } from "@/src/config/constants"
import { revealScene, useScene } from "@/src/lib/motion"
import { withBasePath } from "@/src/lib/utils"

/** 03. Side projects: a thumbnail, the logo, the name and one line. Each tile is a link. */
export const Projects = () => {
  const ref = useScene(revealScene)

  return (
    <section
      ref={ref}
      id="projects"
      data-nav="#projects"
      className="relative scroll-mt-16 border-y border-ink"
    >
      <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-[72px] lg:px-16 lg:pt-28 lg:pb-[120px]">
        <SectionHeader index="03" title={MORE.title} subtitle={MORE.line} />

        <div
          data-reveal
          className="mt-9 grid gap-[18px] lg:mt-16 lg:grid-cols-3"
        >
          {PROJECTS.slice(0, 3).map((project) => (
            <a
              key={project.name}
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="tile rv card"
            >
              <span className="relative block aspect-[16/10] overflow-hidden border border-ink">
                <Image
                  src={withBasePath(project.thumb)}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 30vw, 92vw"
                  className="object-cover"
                  style={{ objectPosition: project.thumbPosition ?? "top" }}
                />
              </span>
              <span aria-hidden className="tile-go">
                →
              </span>
              <span className="mt-5 flex items-center gap-3.5 px-2.5">
                {project.logo ? (
                  <Logo
                    src={project.logo}
                    fit={project.logoFit}
                    position={project.thumbPosition}
                    className="size-10"
                  />
                ) : null}
                <b className="text-[32px] leading-none font-extrabold tracking-[-0.035em] lg:text-[40px]">
                  {project.name}
                </b>
              </span>
              <p className="mt-3.5 px-2.5 font-mono text-xs font-medium tracking-[0.05em] uppercase sm:text-sm">
                {project.line}
              </p>
            </a>
          ))}
        </div>
      </div>
      <Fig label="03" />
    </section>
  )
}
