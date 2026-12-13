"use client"

import { motion } from "framer-motion"

import { Fig, Fit, SectionHeader } from "@/src/components/blueprint"
import { BrandIcon } from "@/src/components/icons"
import { Needs } from "@/src/components/needs"
import { useMediaQuery } from "@/src/components/use-media-query"
import { WINS } from "@/src/config/constants"
import { MOTION, onEnter, useScene, type Scene } from "@/src/lib/motion"

/** Resting angle and vertical offset per card slot. */
const SLOTS = [
  { r: -4, y: 0 },
  { r: 5, y: -28 },
  { r: -3, y: 22 },
  { r: 4, y: 8 },
  { r: -5, y: 30 },
  { r: 5, y: 12 },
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

/** Longest single word across the card titles, so every card shares one type size. */
const TITLE_CHARS = Math.max(
  ...WINS.cards.flatMap((c) => c.title.split(" ").map((w) => w.length))
)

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
  const cards = WINS.cards.slice(0, 6)
  const spare = Math.max(0, Math.min(WINS.placeholders, 6 - cards.length))

  return (
    <section
      ref={ref}
      id="wins"
      data-nav="#wins"
      className="relative scroll-mt-16 overflow-hidden border-b border-ink"
    >
      <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-[72px] lg:px-16 lg:pt-28 lg:pb-[120px]">
        <SectionHeader index="05" title={WINS.title} subtitle={WINS.line} />
        <div className="mt-11 grid items-center gap-11 lg:mt-[72px] lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-[72px]">
          <b className="block text-[40vw] leading-[0.82] font-extrabold tracking-[-0.06em] text-blue sm:text-[230px]">
            {WINS.count}
          </b>

          <ul className="wins-board grid grid-cols-2 content-start gap-x-4 gap-y-8 pt-4 sm:grid-cols-3 lg:gap-x-7 lg:gap-y-14 xl:grid-cols-4">
            {cards.map((card, i) => (
              <li
                key={card.title}
                className="win-slot"
                style={{
                  rotate: `${SLOTS[i].r}deg`,
                  translate: `0 ${SLOTS[i].y}px`,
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
                        ? "self-start bg-blue px-2 py-1 font-mono text-[11px] font-medium text-paper"
                        : "self-start bg-ink px-2 py-1 font-mono text-[11px] font-medium text-paper"
                    }
                  >
                    {card.tag}
                  </span>
                  <BrandIcon
                    name={card.icon}
                    colored
                    className="absolute top-2.5 right-3 text-2xl"
                  />
                  <h3 className="mt-auto">
                    <Fit
                      value={card.title}
                      max={34}
                      chars={TITLE_CHARS}
                      wrap
                      numClassName="font-extrabold tracking-[-0.03em]"
                    />
                  </h3>
                </motion.div>
              </li>
            ))}
            {process.env.NODE_ENV === "development"
              ? Array.from({ length: spare }, (_, i) => (
                  <li
                    key={i}
                    className="win-slot"
                    style={{
                      rotate: `${SLOTS[cards.length + i].r}deg`,
                      translate: `0 ${SLOTS[cards.length + i].y}px`,
                    }}
                  >
                    <Needs className="h-[150px] lg:h-[170px]">
                      hackathon win
                    </Needs>
                  </li>
                ))
              : null}
          </ul>
        </div>
      </div>
      <Fig label="05" />
    </section>
  )
}
