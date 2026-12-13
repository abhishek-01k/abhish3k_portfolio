"use client"

import Image from "next/image"

import { Fit, Fig, SectionHeader } from "@/src/components/blueprint"
import { BrandIcon, LineIcon } from "@/src/components/icons"
import { ABOUT, SITE } from "@/src/config/constants"
import { revealScene, useScene } from "@/src/lib/motion"
import { withBasePath } from "@/src/lib/utils"

/** 01. Who he is, before any work is shown. */
export const About = () => {
  const ref = useScene(revealScene)

  return (
    <section
      ref={ref}
      id="about"
      data-nav="#about"
      className="relative scroll-mt-16 border-b border-ink"
    >
      <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-[72px] lg:px-16 lg:pt-28 lg:pb-[120px]">
        <SectionHeader
          index="01"
          title={ABOUT.title}
          subtitle={ABOUT.subtitle}
        />

        <div className="mt-9 grid items-center gap-7 lg:mt-16 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-16">
          <figure className="card w-full max-w-[280px] p-2.5 lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden border border-ink">
              <Image
                src={withBasePath(SITE.photo)}
                alt={`Portrait of ${SITE.name}`}
                fill
                sizes="(min-width: 1024px) 300px, 280px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2 flex justify-between gap-2.5 font-mono text-[10.5px] font-medium tracking-[0.08em] text-ink/70 uppercase">
              <span>FIG. 01 A</span>
              <span>{SITE.name}</span>
            </figcaption>
          </figure>
          <p className="text-[29px] leading-[1.08] font-semibold tracking-[-0.03em] lg:text-[46px]">
            {ABOUT.lede.map((run) =>
              "em" in run ? (
                <em
                  key={run.text}
                  className="font-serif text-[1.08em] font-normal tracking-[-0.01em] text-blue"
                >
                  {run.text}
                </em>
              ) : (
                run.text
              )
            )}
          </p>
        </div>

        <div className="mt-7 lg:mt-12">
          <ul
            data-reveal
            className="grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-4"
          >
            {ABOUT.facts.map((fact) => (
              <li
                key={fact.label}
                className="rv card relative px-4 py-3.5 lg:px-[22px] lg:py-5"
              >
                <LineIcon
                  name={fact.icon}
                  className="absolute right-3.5 bottom-3"
                />
                <Fit
                  value={fact.value}
                  max={44}
                  maxMobile={30}
                  numClassName="font-extrabold tracking-[-0.04em] text-blue"
                />
                <span className="mt-2.5 block font-mono text-[10.5px] font-medium tracking-[0.06em] text-ink/70 uppercase lg:text-xs">
                  {fact.label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <h3 className="mt-11 flex items-center gap-3.5 font-mono text-xs font-medium tracking-[0.1em] text-blue uppercase after:flex-1 after:border-t after:border-ink lg:mt-20">
          {ABOUT.doTitle}
        </h3>
        <ul data-reveal className="mt-6 grid gap-2.5 lg:grid-cols-3 lg:gap-4">
          {ABOUT.does.map((item) => (
            <li key={item.title} className="rv card px-5 py-[18px] lg:p-[26px]">
              <b className="block text-[28px] leading-none font-extrabold tracking-[-0.035em] lg:text-[38px]">
                {item.title}
              </b>
              <span className="mt-1.5 block text-base leading-snug text-ink/70 lg:mt-3 lg:text-[19px]">
                {item.line}
              </span>
            </li>
          ))}
        </ul>

        <ul className="mt-8 flex flex-wrap items-center gap-2.5 font-mono text-[12.5px] font-medium lg:text-sm">
          <li className="mr-2 text-xs tracking-[0.1em] text-blue uppercase">
            Stack
          </li>
          {ABOUT.stack.map((item) => (
            <li
              key={item.label}
              className="inline-flex items-center gap-2 border border-ink bg-paper px-2.5 py-1.5 lg:px-[13px] lg:py-2"
            >
              <BrandIcon name={item.icon} colored className="text-base" />
              {item.label}
            </li>
          ))}
        </ul>
      </div>
      <Fig label="01" />
    </section>
  )
}
