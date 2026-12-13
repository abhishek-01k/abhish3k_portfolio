"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)
gsap.config({ nullTargetWarn: false })

/** Scenes only run when the visitor allows motion. Without it the markup is simply visible. */
export const MOTION = "(prefers-reduced-motion: no-preference)"
export const DESKTOP = `(min-width: 1024px) and ${MOTION}`
export const MOBILE = `(max-width: 1023.98px) and ${MOTION}`
/** Pinned and sideways scenes need room. Below this they are a plain vertical stack. */
export const PIN = `(min-width: 768px) and ${MOTION}`
export const PIN_TABLET = `(min-width: 768px) and (max-width: 1023.98px) and ${MOTION}`

/** Height of the fixed top bar. Pins start below it. */
export const BAR = 64

export type Scene = (mm: gsap.MatchMedia, root: HTMLElement) => void

/**
 * Runs a GSAP scene scoped to the returned ref and reverts it on unmount.
 * Pass a module-level function so the effect runs once.
 */
export const useScene = <T extends HTMLElement = HTMLElement>(scene: Scene) => {
  const ref = useRef<T>(null)
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const mm = gsap.matchMedia(root)
    scene(mm, root)
    return () => mm.revert()
  }, [scene])
  return ref
}

/** Blueprint entrance: the outline appears first, then the box fills with paper. */
export const boxIn = (
  tl: gsap.core.Timeline,
  targets: gsap.TweenTarget,
  at: number | string,
  stagger = 0.12
) => {
  tl.from(targets, { autoAlpha: 0, duration: 0.2, stagger }, at)
  tl.from(
    targets,
    { backgroundColor: "rgba(245,244,239,0)", duration: 0.3, stagger },
    typeof at === "number" ? at + 0.25 : `${at}+=0.25`
  )
  return tl
}

/** Plays a timeline once when the trigger scrolls into view. */
export const onEnter = (trigger: Element, start = "top 72%") =>
  gsap.timeline({ scrollTrigger: { trigger, start, once: true } })

/**
 * Generic entrance: inside every [data-reveal] group, the .rv items
 * outline then fill, one after another, when the group scrolls in.
 */
export const revealScene: Scene = (mm, root) => {
  mm.add(MOTION, () => {
    const groups = root.matches("[data-reveal]")
      ? [root]
      : Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"))
    groups.forEach((group) => {
      const items = group.querySelectorAll(".rv")
      if (items.length) boxIn(onEnter(group, "top 82%"), items, 0)
    })
  })
}

export { gsap, ScrollTrigger }
