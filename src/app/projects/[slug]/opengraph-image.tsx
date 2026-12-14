import { SITE } from "@/src/config/constants"
import { getWork, PROJECTS } from "@/src/config/work"
import { ogSize, renderOgImage } from "@/src/lib/og"

export const dynamic = "force-static"
export const dynamicParams = false
export const generateStaticParams = () =>
  PROJECTS.map((work) => ({ slug: work.slug }))

export const alt = SITE.title
export const size = ogSize
export const contentType = "image/png"

export default async function ProjectOgImage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const work = getWork((await params).slug)
  return renderOgImage(
    work ? { title: work.name, line: work.line, kicker: work.role } : undefined
  )
}
