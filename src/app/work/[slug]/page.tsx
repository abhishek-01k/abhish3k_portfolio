import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { SITE } from "@/src/config/constants"
import { getWork, WORKS } from "@/src/config/work"
import { Contact } from "@/src/sections/contact"
import { CourseItStory } from "@/src/sections/courseit-story"
import { Footer } from "@/src/sections/footer"
import { Funnel } from "@/src/sections/funnel"
import { Pipeline } from "@/src/sections/pipeline"
import { PushGallery } from "@/src/sections/push-gallery"
import { WorkPage } from "@/src/sections/work-page"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export const generateStaticParams = () =>
  WORKS.map((work) => ({ slug: work.slug }))

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const work = getWork((await params).slug)
  if (!work) return {}
  const title = `${work.name}: ${work.role}`
  return {
    title,
    description: work.line,
    alternates: { canonical: `${SITE.url}/work/${work.slug}` },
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

export default async function WorkRoute({ params }: Props) {
  const work = getWork((await params).slug)
  if (!work) notFound()

  return (
    <>
      <main id="top" className="pt-16">
        <WorkPage work={work} {...SCENES[work.slug]} />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
