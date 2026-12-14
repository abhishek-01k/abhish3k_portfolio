"use client"

import { Fragment, useLayoutEffect, useRef } from "react"

import { cn } from "@/src/lib/utils"

/** Rough glyph width in em, used only for the first paint before the text is measured. */
const GLYPH = 0.62

type Member = { ideal: number; apply: (px: number) => void }
/** Fits that share a `group` settle on the smallest size any of them needs. */
const groups = new Map<string, Map<symbol, Member>>()
const settle = (group: string) => {
  const members = groups.get(group)
  if (!members?.size) return
  const px = Math.min(...Array.from(members.values(), (m) => m.ideal))
  members.forEach((m) => m.apply(px))
}

/**
 * Big text that fills its box and never spills out of it.
 * It renders at the design size (`max`, or `maxMobile` below 1024px), is
 * measured, and is scaled down only when it would overflow. It never wraps,
 * except with `wrap`, where words may break onto lines and the widest word
 * must fit. Siblings with the same `group` share one size.
 */
export const Fit = ({
  value,
  max,
  maxMobile = max,
  min = 14,
  group,
  cap,
  wrap = false,
  className,
  numClassName,
}: {
  value: string
  max: number
  maxMobile?: number
  min?: number
  group?: string
  /** Extra upper bound, for example "30svh". */
  cap?: string
  wrap?: boolean
  className?: string
  numClassName?: string
}) => {
  const box = useRef<HTMLSpanElement>(null)
  const text = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const boxEl = box.current
    const el = text.current
    if (!boxEl || !el) return
    const id = Symbol(value)
    const words = wrap ? value.split(" ") : [value]
    const set = (px: number) => el.style.setProperty("--fit", `${px}px`)
    let lastWidth = -1

    const measure = () => {
      const avail = boxEl.clientWidth
      if (!avail) return
      // render at the design size, then see how wide the text really is
      set(9999)
      const top = parseFloat(getComputedStyle(el).fontSize)
      let width = 0
      el.querySelectorAll<HTMLElement>("[data-w]").forEach((part, i) => {
        // a counter may be showing another number right now: measure the real value
        const shown = part.textContent
        if (shown !== words[i]) part.textContent = words[i]
        width = Math.max(width, part.offsetWidth)
        if (shown !== words[i]) part.textContent = shown
      })
      const ideal =
        width + 1 > avail
          ? Math.max(min, Math.floor(((top * avail) / (width + 1)) * 2) / 2)
          : top
      if (!group) return set(ideal)
      const members = groups.get(group) ?? new Map<symbol, Member>()
      groups.set(group, members)
      members.set(id, { ideal, apply: set })
      settle(group)
    }

    measure()
    const observer = new ResizeObserver(() => {
      if (boxEl.clientWidth === lastWidth) return
      lastWidth = boxEl.clientWidth
      measure()
    })
    observer.observe(boxEl)
    document.fonts.ready.then(measure)

    return () => {
      observer.disconnect()
      if (!group) return
      groups.get(group)?.delete(id)
      settle(group)
    }
  }, [value, min, group, wrap])

  const parts = wrap ? value.split(" ") : [value]
  const longest = Math.max(...parts.map((part) => part.length))
  const guess = `${Math.floor(1000 / (longest * GLYPH)) / 10}cqi`

  return (
    <span ref={box} className={cn("fit-box", className)}>
      <b
        ref={text}
        className={cn("fit", wrap && "fit-wrap", numClassName)}
        style={
          {
            "--fit": cap ? `min(${guess}, ${cap})` : guess,
            "--fit-min": `${min}px`,
            "--fit-max-m": cap
              ? `min(${maxMobile}px, ${cap})`
              : `${maxMobile}px`,
            "--fit-max-d": cap ? `min(${max}px, ${cap})` : `${max}px`,
          } as React.CSSProperties
        }
      >
        {parts.map((part, i) => (
          <Fragment key={i}>
            {i ? " " : null}
            <span data-w className="inline-block whitespace-nowrap">
              {part}
            </span>
          </Fragment>
        ))}
      </b>
    </span>
  )
}
