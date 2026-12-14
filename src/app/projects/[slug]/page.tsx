import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { getWork, PROJECTS } from "@/src/config/work"
import { WorkRoute, workMetadata } from "@/src/sections/work-route"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export const generateStaticParams = () =>
  PROJECTS.map((work) => ({ slug: work.slug }))

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const work = getWork((await params).slug)
  return work?.kind === "project" ? workMetadata(work) : {}
}

export default async function ProjectRoute({ params }: Props) {
  const work = getWork((await params).slug)
  if (work?.kind !== "project") notFound()

  return <WorkRoute work={work} />
}
