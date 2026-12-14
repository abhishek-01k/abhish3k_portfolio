import { Fit } from "@/src/components/blueprint"
import { Shot } from "@/src/components/media"
import type { WorkBlock } from "@/src/config/work"
import { BlockCard } from "@/src/sections/block-card"

/**
 * The stories of one job or project: one per row, each a title, 2 or 3
 * sentences, its number and a picture (a screenshot or a rebuilt card). Used
 * on the project pages and, for jobs, inline in the Work section of the
 * landing page.
 */
export const WorkBlocks = ({
  blocks,
  reveal = false,
}: {
  blocks: WorkBlock[]
  /** Inside a reveal scene the pictures outline then fill as they scroll in. */
  reveal?: boolean
}) => (
  <div className="grid gap-14 lg:gap-24">
    {blocks.slice(0, 6).map((block, i) => (
      <div
        key={block.title}
        data-reveal={reveal ? "" : undefined}
        className="grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-2 lg:gap-16"
      >
        <div className={i % 2 ? "min-w-0 lg:order-2" : "min-w-0"}>
          <span className="font-mono text-[13px] font-medium text-blue">
            0{i + 1}
          </span>
          <h3 className="mt-2 text-[32px] leading-none font-extrabold tracking-[-0.035em] lg:text-[52px]">
            {block.title}
          </h3>
          <p className="mt-4 max-w-[560px] text-lg leading-snug text-ink/70 lg:mt-5 lg:text-[22px]">
            {block.body}
          </p>
          {block.stat ? (
            <div className="mt-6">
              <Fit
                value={block.stat.value}
                max={64}
                maxMobile={40}
                numClassName="font-extrabold tracking-[-0.045em] text-blue"
              />
              <span className="mt-2 block font-mono text-[11px] font-medium tracking-[0.06em] text-ink/70 uppercase lg:text-xs">
                {block.stat.label}
              </span>
            </div>
          ) : null}
        </div>
        {block.shot ? (
          <Shot {...block.shot} className={reveal ? "rv" : undefined} />
        ) : block.card ? (
          <BlockCard card={block.card} className={reveal ? "rv" : undefined} />
        ) : null}
      </div>
    ))}
  </div>
)
