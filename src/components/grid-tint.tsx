"use client"

import { useEffect, useRef } from "react"

const CELL = 32
/** Cell offsets (in grid cells) that light up around the pointer. */
const PATTERN = [
  [0, 0],
  [-1, 0],
  [0, -1],
  [-1, -1],
  [1, 0],
  [-2, -1],
  [0, -2],
  [-1, 1],
]

/**
 * Tints the grid cells under the cursor and shows a crosshair there.
 * Rests on the element matching `anchor` until a mouse moves over the parent.
 */
export const GridTint = ({ anchor }: { anchor: string }) => {
  const layer = useRef<HTMLDivElement>(null)
  const cells = useRef<HTMLDivElement>(null)
  const cross = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = layer.current
    const host = el?.parentElement
    if (!el || !host) return

    const place = (clientX: number, clientY: number) => {
      const rect = el.getBoundingClientRect()
      const x = clientX - rect.left
      const y = clientY - rect.top
      const sx = Math.floor(x / CELL) * CELL
      const sy = Math.floor(y / CELL) * CELL
      if (cells.current)
        cells.current.style.transform = `translate(${sx}px, ${sy}px)`
      if (cross.current)
        cross.current.style.transform = `translate(${x}px, ${y}px)`
    }

    const rest = () => {
      const target = host.querySelector(anchor)
      if (!target) return
      const r = target.getBoundingClientRect()
      const rect = el.getBoundingClientRect()
      // snap the resting point to a grid intersection
      const gx = Math.round((r.left + r.width / 2 - rect.left) / CELL) * CELL
      const gy = Math.round((r.top + r.height / 2 - rect.top) / CELL) * CELL
      place(rect.left + gx, rect.top + gy)
      el.style.opacity = "1"
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      const rect = host.getBoundingClientRect()
      if (e.clientY < rect.top || e.clientY > rect.bottom) return
      place(e.clientX, e.clientY)
    }

    rest()
    window.addEventListener("resize", rest)
    window.addEventListener("pointermove", onMove, { passive: true })
    host.addEventListener("pointerleave", rest)
    return () => {
      window.removeEventListener("resize", rest)
      window.removeEventListener("pointermove", onMove)
      host.removeEventListener("pointerleave", rest)
    }
  }, [anchor])

  return (
    <div
      ref={layer}
      aria-hidden
      data-overflow-ok
      className="pointer-events-none absolute inset-0 z-0 opacity-0"
    >
      <div ref={cells} className="absolute top-0 left-0">
        {PATTERN.map(([cx, cy]) => (
          <i
            key={`${cx}:${cy}`}
            className="absolute size-[31px] bg-tint"
            style={{ left: cx * CELL + 1, top: cy * CELL + 1 }}
          />
        ))}
      </div>
      <div ref={cross} className="crosshair absolute top-0 left-0" />
    </div>
  )
}
