import type { Metadata } from "next"
import { notFound, permanentRedirect } from "next/navigation"

import { getWork, workHref, WORKS } from "@/src/config/work"
import { WorkRoute, workMetadata } from "@/src/sections/work-route"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

/** Jobs live here. Projects used to: their old URLs redirect to /projects. */
export const generateStaticParams = () =>
  WORKS.map((work) => ({ slug: work.slug }))

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const work = getWork((await params).slug)
  return work?.kind === "work" ? workMetadata(work) : {}
}

export default async function JobRoute({ params }: Props) {
  const work = getWork((await params).slug)
  if (!work) notFound()
  if (work.kind !== "work") permanentRedirect(workHref(work))

  return <WorkRoute work={work} />
}
