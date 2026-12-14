"use client"

import {
  createContext,
  Fragment,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react"
import {
  motion,
  useReducedMotion,
  type HTMLMotionProps,
  type Variants,
} from "framer-motion"

import { BAR } from "@/src/lib/motion"

const EASE = [0.22, 1, 0.36, 1] as const
const RISE = 24
const STAGGER = 0.07
/** How much of a thing (or of the screen, when the thing is taller) must show before it comes in. */
const AMOUNT = 0.25
/** Things that come in on the same frame queue up behind each other, up to this many. */
const QUEUE = 8

/**
 * A hidden thing waits on the side of the screen it is on: 24px lower when it
 * is below, 24px higher when it is above. So it always moves away from the
 * edge it left by, and the shift can never push it back into view.
 */
type Phase = "below" | "above" | "show"
type Custom = { still: boolean; wait: number }

const tween = (duration: number, { still, wait }: Custom) =>
  still
    ? { duration: 0 }
    : { duration, ease: EASE, ...(wait ? { delay: wait } : undefined) }

const item = (blur: boolean): Variants => {
  const hide = (y: number) => (custom: Custom) => ({
    opacity: 0,
    y,
    ...(blur ? { filter: "blur(4px)" } : undefined),
    transition: tween(0.5, { ...custom, wait: 0 }),
  })
  return {
    below: hide(RISE),
    above: hide(-RISE),
    show: (custom: Custom) => ({
      opacity: 1,
      y: 0,
      ...(blur
        ? { filter: "blur(0px)", transitionEnd: { filter: "none" } }
        : undefined),
      transition: tween(blur ? 0.7 : 0.6, custom),
    }),
  }
}
const PLAIN = item(false)
const SOFT = item(true)

/** A group has no look of its own: it only sets the order its children come in. */
const GROUP: Variants = {
  show: ({ still, wait, gap }: Custom & { gap: number }) => ({
    transition: still ? {} : { delayChildren: wait, staggerChildren: gap },
  }),
}

type Listener = (entry: IntersectionObserverEntry, queue: () => number) => void
const listeners = new Map<Element, Listener>()
let observer: IntersectionObserver | undefined

/** One observer for every reveal on the page. */
const watch = (el: Element, listener: Listener) => {
  observer ??= new IntersectionObserver(
    (entries) => {
      let place = 0
      const queue = () => Math.min(place++, QUEUE) * STAGGER
      entries.forEach((entry) => listeners.get(entry.target)?.(entry, queue))
    },
    {
      // what is under the fixed top bar counts as out of view
      rootMargin: `-${BAR}px 0px 0px 0px`,
      threshold: Array.from({ length: 26 }, (_, i) => i / 100),
    }
  )
  listeners.set(el, listener)
  observer.observe(el)
  return () => {
    listeners.delete(el)
    observer?.unobserve(el)
  }
}

/** Where the element is: in view, or hidden below or above the screen. */
const useView = (off: boolean) => {
  const ref = useRef<HTMLDivElement>(null)
  const shown = useRef(false)
  const [view, setView] = useState<{ phase: Phase; wait: number }>({
    phase: "below",
    wait: 0,
  })

  useEffect(() => {
    const el = ref.current
    if (!el || off) return
    return watch(el, (entry, queue) => {
      const box = entry.boundingClientRect
      const top = entry.rootBounds?.top ?? 0
      const height = entry.rootBounds?.height ?? window.innerHeight
      const seen =
        entry.isIntersecting &&
        entry.intersectionRect.height + 0.5 >=
          AMOUNT * Math.min(box.height, height)

      if (seen) {
        if (shown.current) return
        shown.current = true
        setView({ phase: "show", wait: queue() })
        return
      }
      shown.current = false
      const phase =
        box.top + box.height / 2 < top + height / 2 ? "above" : "below"
      setView((prev) => (prev.phase === phase ? prev : { phase, wait: 0 }))
    })
  }, [off])

  return [ref, view] as const
}

/** `inherit`: a parent group decides when this plays, so it does not watch itself. */
const useReveal = (inherit: boolean) => {
  const still = useReducedMotion() ?? false
  const [ref, view] = useView(inherit || still)
  return {
    ref,
    still,
    wait: view.wait,
    own: inherit
      ? undefined
      : { initial: "below", animate: still ? "show" : view.phase },
  }
}

/** True under a Reveal or a RevealGroup: what is inside follows it. */
const Grouped = createContext(false)

type As =
  | "div"
  | "span"
  | "p"
  | "b"
  | "i"
  | "h1"
  | "h2"
  | "h3"
  | "header"
  | "figure"
  | "ul"
  | "ol"
  | "li"
  | "dl"

type Props = Omit<
  HTMLMotionProps<"div">,
  "ref" | "children" | "initial" | "animate" | "variants" | "custom"
> & {
  /** The element to render. The reveal adds no wrapper of its own. */
  as?: As
  children?: React.ReactNode
}

/**
 * Fades and rises in when it scrolls into view and fades out again when it
 * leaves, every time. On its own it watches itself; inside a RevealGroup it
 * follows the group. `blur` adds the soft focus headings get (not on phones).
 * With reduced motion, and without JavaScript, it is simply visible (see
 * [data-rv] in globals.css).
 */
export const Reveal = ({
  as = "div",
  blur = false,
  children,
  ...rest
}: Props & { blur?: boolean }) => {
  const Tag = motion[as] as typeof motion.div
  const { ref, still, wait, own } = useReveal(useContext(Grouped))

  return (
    <Grouped value>
      <Tag
        ref={ref}
        data-rv=""
        variants={blur ? SOFT : PLAIN}
        custom={{ still, wait }}
        {...own}
        {...rest}
      >
        {children}
      </Tag>
    </Grouped>
  )
}

/**
 * Plays the Reveals inside it one after another when the group itself scrolls
 * into view. For things that belong together: a header, a column of text, a
 * row of chips. The group does not move, only its children do.
 */
export const RevealGroup = ({
  as = "div",
  gap = STAGGER,
  children,
  ...rest
}: Props & { gap?: number }) => {
  const Tag = motion[as] as typeof motion.div
  const { ref, still, wait, own } = useReveal(false)

  return (
    <Grouped value>
      <Tag
        ref={ref}
        variants={GROUP}
        custom={{ still, wait, gap }}
        {...own}
        {...rest}
      >
        {children}
      </Tag>
    </Grouped>
  )
}

/** A heading that rises word by word. The heading stays put; the words move. */
export const RevealWords = ({
  as = "h2",
  text,
  ...rest
}: Omit<Props, "children"> & { text: string }) => {
  const Tag = motion[as] as typeof motion.div
  const { ref, still, wait, own } = useReveal(useContext(Grouped))

  return (
    <Tag
      ref={ref}
      variants={GROUP}
      custom={{ still, wait, gap: 0.06 }}
      {...own}
      {...rest}
    >
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          {i ? " " : null}
          <motion.span
            data-rv=""
            variants={SOFT}
            custom={{ still, wait: 0 }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </Fragment>
      ))}
    </Tag>
  )
}
