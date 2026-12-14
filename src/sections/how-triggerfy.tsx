import Image from "next/image"

import { TRIGGERFY } from "@/src/config/constants"
import { withBasePath } from "@/src/lib/utils"
import { HowItWorks } from "@/src/sections/how-it-works"

/** Triggerfy: comment, DM, click, CRM. One of its own product images per step. */
export const TriggerfyHow = () => (
  <HowItWorks
    steps={TRIGGERFY.how.map((step) => ({
      title: step.title,
      line: step.line,
      visual: (
        <figure className="mx-auto max-w-[520px]">
          <Image
            data-play
            src={withBasePath(step.src)}
            alt={step.alt}
            width={step.width}
            height={step.height}
            sizes="(min-width: 640px) 520px, 88vw"
            className="block h-auto w-full border border-ink"
          />
          <figcaption
            data-play
            className="mt-4 flex flex-wrap items-baseline justify-center gap-x-2.5 gap-y-1"
          >
            <b className="text-[34px] leading-none font-extrabold tracking-[-0.04em] whitespace-nowrap text-blue lg:text-[44px]">
              {step.stat.value}
            </b>
            <span className="font-mono text-xs font-medium tracking-[0.06em] text-ink/70 uppercase">
              {step.stat.label}
            </span>
          </figcaption>
        </figure>
      ),
    }))}
  />
)
