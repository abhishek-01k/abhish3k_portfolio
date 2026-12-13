"use client"

import { useRef } from "react"
import { motion } from "framer-motion"

import { Fig } from "@/src/components/blueprint"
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

/** F8. Wins as index cards pinned to the grid. With a mouse they can be dragged and thrown. */
export const Wins = () => {
  const ref = useScene(scene)
  const bounds = useRef<HTMLDivElement>(null)
  const fine = useMediaQuery("(pointer: fine)")
  const cards = WINS.cards.slice(0, 6)
  const spare = Math.max(0, Math.min(WINS.placeholders, 6 - cards.length))

  return (
    <section
      ref={ref}
      id="wins"
      data-nav="#wins"
      className="relative scroll-mt-16 overflow-hidden"
    >
      <div
        ref={bounds}
        className="mx-auto grid max-w-[1440px] gap-12 px-5 py-24 lg:grid-cols-[minmax(0,2fr)_minmax(0,3.4fr)] lg:gap-10 lg:px-16 lg:py-32"
      >
        <h2>
          <b className="block text-[40vw] leading-[0.82] font-extrabold tracking-[-0.06em] text-blue sm:text-[210px]">
            {WINS.count}
          </b>
          <span className="mt-2 block font-serif text-4xl leading-none italic lg:text-[52px]">
            {WINS.line}
          </span>
        </h2>

        <ul className="wins-board grid grid-cols-2 content-start gap-x-4 gap-y-8 pt-4 sm:grid-cols-3 lg:gap-x-7 lg:gap-y-16 lg:pt-6">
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
                dragConstraints={bounds}
                dragElastic={0.15}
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
                <h3 className="mt-auto text-2xl leading-none font-extrabold tracking-[-0.03em] lg:text-[34px]">
                  {card.title}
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
      <Fig n={8} />
    </section>
  )
}
