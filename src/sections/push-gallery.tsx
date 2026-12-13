"use client"

import { Dimension, Fig, SectionTitle } from "@/src/components/blueprint"
import { Needs } from "@/src/components/needs"
import { PUSH_CHAIN } from "@/src/config/constants"
import {
  BAR,
  gsap,
  MOTION,
  ScrollTrigger,
  useScene,
  type Scene,
} from "@/src/lib/motion"

const scene: Scene = (mm, root) => {
  mm.add(MOTION, () => {
    const q = gsap.utils.selector(root)
    const pin = q(".gallery-pin")[0]
    const track = q(".gallery-track")[0]
    const mq = q(".gallery-mq")[0]
    root.dataset.pinned = ""

    const distance = () => Math.max(0, track.scrollWidth - window.innerWidth)
    const skew = gsap.quickTo(mq, "skewX", { duration: 0.4, ease: "power3" })

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: pin,
        start: `top ${BAR}`,
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
        onUpdate: (self) =>
          skew(gsap.utils.clamp(-10, 10, self.getVelocity() / -250)),
      },
    })
    tl.to(track, { x: () => -distance() }, 0)
    tl.fromTo(q(".gallery-bar b"), { scaleX: 0.12 }, { scaleX: 1 }, 0)
    tl.to(mq, { xPercent: -35 }, 0)

    return () => {
      delete root.dataset.pinned
      ScrollTrigger.refresh()
    }
  })
}

/** F4. Horizontal pinned gallery: scrolling down moves the Push Chain cards sideways. */
export const PushGallery = () => {
  const ref = useScene(scene)

  return (
    <section
      ref={ref}
      data-nav="#work"
      className="gallery relative overflow-hidden"
    >
      <div className="gallery-pin flex flex-col pt-10 pb-10 lg:pt-12">
        <div className="mx-auto w-full max-w-[1440px] px-5 lg:px-16">
          <SectionTitle title={PUSH_CHAIN.name}>
            {PUSH_CHAIN.role}{" "}
            <span className="text-blue">{PUSH_CHAIN.years}</span>
          </SectionTitle>
        </div>

        <div className="gallery-view mt-10 min-h-0 overflow-x-auto pb-3 lg:mt-14">
          <div className="gallery-track flex w-max gap-5 px-5 lg:gap-8 lg:px-[max(64px,calc(50vw-656px))]">
            {PUSH_CHAIN.cards.map((card) => (
              <article
                key={card.name}
                className="gallery-card card flex w-[78vw] max-w-[520px] shrink-0 flex-col p-6 lg:p-8"
              >
                <h3 className="text-3xl leading-none font-bold tracking-[-0.03em] lg:text-[42px]">
                  {card.name}
                </h3>
                <Needs className="mt-5 min-h-0 flex-1 basis-24 lg:max-h-28">
                  screenshot
                </Needs>
                {card.metric ? (
                  <div
                    className={
                      card.dimension
                        ? "mt-auto pt-4 text-[23px] leading-none font-extrabold tracking-[-0.035em] whitespace-nowrap text-blue sm:text-[34px] lg:text-[47px]"
                        : "mt-auto pt-4 text-6xl leading-none font-extrabold tracking-[-0.045em] whitespace-nowrap text-blue lg:text-[76px]"
                    }
                  >
                    {card.metric}
                  </div>
                ) : (
                  <Needs className="mt-auto h-16">metric</Needs>
                )}
                {card.dimension ? (
                  <Dimension label={card.label} className="mt-4 mb-1" />
                ) : (
                  <p className="mt-3 font-mono text-xs font-medium tracking-[0.06em] text-ink/70 uppercase lg:text-sm">
                    {card.label}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-6 w-full max-w-[1440px] px-5 lg:mt-8 lg:px-16">
          <div aria-hidden className="gallery-bar h-0.5 bg-grid">
            <b className="block h-full origin-left bg-blue" />
          </div>
        </div>

        <div aria-hidden className="gallery-mq mt-4 lg:mt-6">
          {[0, 1, 2, 3].map((i) => (
            <span key={i}>
              {PUSH_CHAIN.marquee[0]} <em>{PUSH_CHAIN.marquee[1]}</em>{" "}
            </span>
          ))}
        </div>
      </div>
      <Fig n={4} />
    </section>
  )
}
