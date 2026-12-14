import type { MetadataRoute } from "next"

import { SITE } from "@/src/config/constants"
import { workHref, WORKS } from "@/src/config/work"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: SITE.url, lastModified: now, priority: 1 },
    ...WORKS.map((work) => ({
      url: `${SITE.url}${workHref(work)}`,
      lastModified: now,
      priority: 0.8,
    })),
  ]
}
