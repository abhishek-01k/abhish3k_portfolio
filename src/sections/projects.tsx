"use client"

import { Fig, SectionTitle } from "@/src/components/blueprint"
import { Needs } from "@/src/components/needs"
import { MORE, PROJECTS } from "@/src/config/constants"
import { boxIn, MOTION, onEnter, useScene, type Scene } from "@/src/lib/motion"

const scene: Scene = (mm, root) => {
  mm.add(MOTION, () => {
    const bento = root.querySelector(".bento")
    if (!bento) return
    const tl = onEnter(bento)
    boxIn(tl, ".tile", 0, 0.15)
    tl.from(".tile > *", { autoAlpha: 0, duration: 0.25, stagger: 0.04 }, 0.4)
  })
}

/** F7. Other projects as a bento grid. Each tile is a link. */
export const Projects = () => {
  const ref = useScene(scene)

  return (
    <section ref={ref} data-nav="#work" className="relative">
      <div className="mx-auto max-w-[1440px] px-5 py-24 lg:px-16 lg:py-32">
        <SectionTitle title={MORE.title}>{MORE.line}</SectionTitle>

        <div className="bento mt-12 grid gap-[18px] lg:mt-16 lg:h-[520px] lg:grid-cols-12 lg:grid-rows-2">
          {PROJECTS.slice(0, 3).map((project, i) => (
            <a
              key={project.name}
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className={
                i === 0
                  ? "tile card lg:col-span-7 lg:row-span-2"
                  : "tile card lg:col-span-5"
              }
            >
              <span aria-hidden className="tile-go">
                →
              </span>
              <Needs className="mr-16 mb-6 min-h-16 flex-1">screenshot</Needs>
              <h3
                className={
                  i === 0
                    ? "mt-auto text-5xl leading-none font-extrabold tracking-[-0.035em] lg:text-[64px]"
                    : "mt-auto text-4xl leading-none font-extrabold tracking-[-0.035em] lg:text-[44px]"
                }
              >
                {project.name}
              </h3>
              <p className="mt-3.5 font-mono text-xs font-medium tracking-[0.05em] uppercase sm:text-[15px]">
                {project.line}
              </p>
            </a>
          ))}
        </div>
      </div>
      <Fig n={7} />
    </section>
  )
}
