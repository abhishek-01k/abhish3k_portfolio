"use client"

import { Reveal } from "@/src/components/motion/reveal"
import { gsap, MOTION, onEnter, useScene, type Scene } from "@/src/lib/motion"

export type HowCard = {
  title: string
  line: string
  /** The step's screen. Mark parts with data-play, data-type, data-pick or data-tick. */
  visual: React.ReactNode
}

const PAPER = "#f5f4ef"
const INK = "#0e1530"

const scene: Scene = (mm, root) => {
  mm.add(MOTION, () => {
    root.querySelectorAll<HTMLElement>(".how-item").forEach((item) => {
      const card = item.querySelector<HTMLElement>(".how-step")
      const link = item.querySelector(".how-link")
      if (!card) return

      // the short connector draws in as you scroll
      if (link)
        gsap
          .timeline({
            scrollTrigger: {
              trigger: link,
              start: "top 85%",
              end: "bottom 62%",
              scrub: 0.4,
            },
          })
          .from(link.querySelector("i"), {
            scaleY: 0,
            transformOrigin: "50% 0",
            ease: "none",
            duration: 1,
          })
          .from(link.querySelector("b"), { autoAlpha: 0, duration: 0.25 })

      // the card fades and rises, then its content plays
      const tl = onEnter(item, "top 76%")
      tl.from(card, { autoAlpha: 0, y: 40, duration: 0.5, ease: "power2.out" })
      const parts = card.querySelectorAll("[data-play]")
      if (parts.length)
        tl.from(
          parts,
          { autoAlpha: 0, y: 12, duration: 0.3, stagger: 0.12 },
          ">-0.15"
        )
      // a line of text types itself
      card.querySelectorAll<HTMLElement>("[data-type]").forEach((el) => {
        tl.fromTo(
          el,
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            ease: `steps(${Math.max(8, (el.textContent ?? "").length)})`,
            duration: 0.9,
          },
          ">"
        )
      })
      // an option gets picked, then ticked
      const picks = card.querySelectorAll("[data-pick]")
      if (picks.length)
        tl.from(
          picks,
          {
            backgroundColor: PAPER,
            borderColor: INK,
            color: INK,
            duration: 0.25,
          },
          ">+0.15"
        )
      const ticks = card.querySelectorAll("[data-tick]")
      if (ticks.length) tl.from(ticks, { autoAlpha: 0, duration: 0.2 }, ">")
    })
  })
}

/**
 * How it works. The steps sit in the centre of the page, one under another,
 * each in its own card, joined by a short arrow. A card fades and rises as it
 * scrolls in, then its content plays. Without motion everything is visible.
 */
export const HowItWorks = ({ steps }: { steps: HowCard[] }) => {
  const ref = useScene(scene)

  return (
    <section ref={ref} className="relative border-t border-ink">
      <div className="mx-auto max-w-[1440px] px-5 py-12 lg:px-16 lg:py-20">
        <Reveal
          as="h2"
          className="flex items-center gap-3.5 font-mono text-xs font-medium tracking-[0.1em] text-blue uppercase after:flex-1 after:border-t after:border-ink"
        >
          How it works
        </Reveal>
        <ol className="mx-auto mt-8 flex max-w-[760px] flex-col items-center lg:mt-12">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="how-item flex w-full flex-col items-center"
            >
              {i ? (
                <span aria-hidden className="how-link">
                  <i />
                  <b />
                </span>
              ) : null}
              <div className="how-step card w-full px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
                <div className="text-center">
                  <span className="font-mono text-xs font-medium tracking-[0.1em] text-blue uppercase">
                    Step 0{i + 1}
                  </span>
                  <h3 className="mt-2 text-[30px] leading-none font-extrabold tracking-[-0.035em] lg:text-[44px]">
                    {step.title}
                  </h3>
                  <p className="mx-auto mt-3 max-w-[520px] text-base leading-snug text-ink/70 lg:text-xl">
                    {step.line}
                  </p>
                </div>
                <div className="mt-6 lg:mt-8">{step.visual}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
