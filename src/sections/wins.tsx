"use client"

import { motion } from "framer-motion"

import { Fig, Fit, SectionHeader } from "@/src/components/blueprint"
import { BrandIcon } from "@/src/components/icons"
import { useMediaQuery } from "@/src/components/use-media-query"
import { WINS } from "@/src/config/constants"
import { MOTION, onEnter, useScene, type Scene } from "@/src/lib/motion"

/** Resting angle and vertical offset per card slot. Small, so ten cards never touch. */
const SLOTS = [
  { r: -3, y: 0 },
  { r: 2, y: -10 },
  { r: -2, y: 8 },
  { r: 3, y: -4 },
  { r: -2, y: 10 },
  { r: 2, y: 6 },
  { r: -3, y: -6 },
  { r: 3, y: 10 },
  { r: -2, y: 0 },
  { r: 2, y: -8 },
]

const scene: Scene = (mm, root) => {
  mm.add(MOTION, () => {
    const board = root.querySelector(".wins-board")
    if (!board) return
    onEnter(board).from(".win-slot", {
      autoAlpha: 0,
      y: -96,
      ease: "back.out(1.6)",
      duration: 0.5,
      stagger: 0.12,
    })
  })
}

/**
 * How far a card may travel from its pin, in px. A fixed leash instead of a
 * measured container: with measured bounds a card could leave the section on
 * a plain click and be clipped out of sight.
 */
const LEASH = { left: -140, right: 140, top: -100, bottom: 100 }

/** F8. Wins as index cards pinned to the grid. With a mouse they can be dragged and thrown, and they stay near their pin. */
export const Wins = () => {
  const ref = useScene(scene)
  const fine = useMediaQuery("(pointer: fine)")

  return (
    <section
      ref={ref}
      id="wins"
      data-nav="#wins"
      className="relative scroll-mt-16 overflow-hidden border-b border-ink"
    >
      <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-[72px] lg:px-16 lg:pt-28 lg:pb-[120px]">
        <SectionHeader index="04" title={WINS.title} subtitle={WINS.line} />
        <b className="mt-8 block text-[34vw] leading-[0.82] font-extrabold tracking-[-0.06em] text-blue sm:text-[200px] lg:mt-12">
          {WINS.count}
        </b>

        <ul className="wins-board mt-12 grid grid-cols-2 gap-x-3.5 gap-y-9 md:grid-cols-3 lg:mt-16 lg:gap-x-6 lg:gap-y-14 xl:grid-cols-5">
          {WINS.cards.map((card, i) => (
            <li
              key={card.title}
              className="win-slot"
              style={{
                rotate: `${SLOTS[i % SLOTS.length].r}deg`,
                translate: `0 ${SLOTS[i % SLOTS.length].y}px`,
              }}
            >
              <motion.div
                drag={fine}
                dragConstraints={LEASH}
                dragElastic={0.25}
                whileDrag={{ scale: 1.05, zIndex: 5 }}
                className={
                  fine
                    ? "win-card cursor-grab active:cursor-grabbing"
                    : "win-card"
                }
              >
                <span
                  className={
                    card.tag === "Winner"
                      ? "self-start bg-blue px-2 py-1 font-mono text-[11px] font-medium whitespace-nowrap text-paper"
                      : "self-start bg-ink px-2 py-1 font-mono text-[11px] font-medium whitespace-nowrap text-paper"
                  }
                >
                  {card.tag}
                </span>
                {card.icon ? (
                  <BrandIcon
                    name={card.icon}
                    colored
                    className="absolute top-2.5 right-3 text-2xl"
                  />
                ) : null}
                <h3 className="mt-auto">
                  <Fit
                    value={card.title}
                    max={28}
                    maxMobile={21}
                    wrap
                    numClassName="font-extrabold tracking-[-0.03em]"
                  />
                </h3>
                {card.detail ? (
                  <p className="mt-2 font-mono text-[10.5px] leading-snug font-medium text-ink/70 lg:text-[11px]">
                    {card.detail}
                  </p>
                ) : null}
                {card.href ? (
                  <a
                    href={card.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Source for ${card.title}`}
                    onPointerDown={(e) => e.stopPropagation()}
                    className="win-link"
                  >
                    ↗
                  </a>
                ) : null}
              </motion.div>
            </li>
          ))}
        </ul>
      </div>
      <Fig label="04" />
    </section>
  )
}
