"use client"

import { Fig, RolesPill, SectionHeader } from "@/src/components/blueprint"
import { BrandIcon, type BrandName } from "@/src/components/icons"
import { LocalTime } from "@/src/components/local-time"
import { Magnetic } from "@/src/components/motion/magnetic"
import { Needs } from "@/src/components/needs"
import { CONTACT, SITE } from "@/src/config/constants"
import { MOTION, onEnter, useScene, type Scene } from "@/src/lib/motion"

const scene: Scene = (mm, root) => {
  mm.add(MOTION, () => {
    const talk = root.querySelector(".talk")
    if (!talk) return
    const tl = onEnter(talk, "top 80%")
    tl.from(".talk .ch", {
      autoAlpha: 0,
      y: -96,
      ease: "steps(3)",
      duration: 0.3,
      stagger: 0.07,
    })
    tl.from(
      ".contact-rise",
      { autoAlpha: 0, y: 16, duration: 0.4, stagger: 0.12 },
      ">-0.1"
    )
  })
}

/** simple-icons has no LinkedIn mark, so LinkedIn stays text only. */
const ICONS: Record<string, BrandName | undefined> = {
  GitHub: "github",
  X: "x",
  Instagram: "instagram",
}

const Letters = ({ text }: { text: string }) =>
  text.split("").map((ch, i) => (
    <span key={i} className="ch inline-block">
      {ch}
    </span>
  ))

/** F9. Contact: big type, one email, three links, Bangalore time. */
export const Contact = () => {
  const ref = useScene(scene)

  return (
    <section
      ref={ref}
      id="contact"
      data-nav="#contact"
      className="relative scroll-mt-16 overflow-hidden"
    >
      <div className="mx-auto flex min-h-[calc(100svh-64px)] max-w-[1440px] flex-col px-5 pt-16 pb-20 lg:px-16 lg:pt-28 lg:pb-24">
        <SectionHeader
          index="05"
          title={CONTACT.title}
          subtitle={CONTACT.subtitle}
        >
          <RolesPill className="self-center sm:ml-auto">
            {SITE.openTo}
          </RolesPill>
        </SectionHeader>

        <h2
          aria-label={`${CONTACT.lead} ${CONTACT.accent}`}
          className="talk mt-10 leading-none font-extrabold tracking-[-0.06em] whitespace-nowrap lg:mt-6"
        >
          <span aria-hidden>
            <Letters text={CONTACT.lead} />
          </span>{" "}
          <em
            aria-hidden
            className="font-serif font-normal tracking-[-0.03em] text-blue"
          >
            <Letters text={CONTACT.accent} />
          </em>
        </h2>

        <div className="mt-10 mb-12 flex flex-wrap items-end justify-between gap-8 lg:mt-14 lg:mb-16">
          <Magnetic className="contact-rise inline-block" strength={0.2}>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex min-h-11 items-center text-[6.3vw] leading-tight font-semibold tracking-[-0.03em] hover:text-deep sm:text-4xl lg:text-[54px]"
            >
              <span className="border-b-2 border-blue pb-1.5">
                {SITE.email} ↗
              </span>
            </a>
          </Magnetic>
          <Needs className="h-28 w-24">photo</Needs>
        </div>

        <div className="contact-rise mt-auto flex flex-wrap items-end justify-between gap-x-10 gap-y-8 border-t border-ink pt-6">
          <ul className="flex flex-wrap gap-x-7 gap-y-3 text-2xl font-semibold tracking-[-0.02em] lg:gap-x-11 lg:text-4xl">
            {SITE.socials.map((social) => {
              const icon = ICONS[social.label]
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-3 hover:text-deep"
                  >
                    {icon ? (
                      <BrandIcon name={icon} className="text-[0.8em]" />
                    ) : null}
                    {social.label}
                  </a>
                </li>
              )
            })}
          </ul>
          <p className="font-mono text-xs text-ink/70 sm:text-right">
            <b className="block font-sans text-3xl leading-none font-bold tracking-[-0.03em] text-ink tabular-nums lg:text-[44px]">
              <LocalTime />
            </b>
            <span className="mt-2 block">{CONTACT.timeLabel}</span>
          </p>
        </div>
      </div>
      <Fig label="05" />
    </section>
  )
}
