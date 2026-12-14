import type { Metadata } from "next"

import { SITE } from "@/src/config/constants"
import { workHref, type Work } from "@/src/config/work"
import { Contact } from "@/src/sections/contact"
import { CourseItStory } from "@/src/sections/courseit-story"
import { Footer } from "@/src/sections/footer"
import { Funnel } from "@/src/sections/funnel"
import { Pipeline } from "@/src/sections/pipeline"
import { PushGallery } from "@/src/sections/push-gallery"
import { WorkPage } from "@/src/sections/work-page"

export const workMetadata = (work: Work): Metadata => {
  const title = `${work.name}: ${work.role}`
  return {
    title,
    description: work.line,
    alternates: { canonical: `${SITE.url}${workHref(work)}` },
    openGraph: { title, description: work.line, type: "article" },
    twitter: { card: "summary_large_image", title, description: work.line },
  }
}

/** Each project's animations sit on its own page. */
const SCENES: Record<
  string,
  { before?: React.ReactNode; after?: React.ReactNode }
> = {
  courseit: { before: <CourseItStory />, after: <Pipeline /> },
  triggerfy: { before: <Funnel /> },
  "push-chain": { after: <PushGallery /> },
}

/** The page behind /work/[slug] and /projects/[slug]. */
export const WorkRoute = ({ work }: { work: Work }) => (
  <>
    <main id="top" className="pt-16">
      <WorkPage work={work} {...SCENES[work.slug]} />
      <Contact />
    </main>
    <Footer />
  </>
)
