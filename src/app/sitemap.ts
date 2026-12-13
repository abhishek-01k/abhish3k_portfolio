import type { MetadataRoute } from "next"

import { SITE } from "@/src/config/constants"
import { WORKS } from "@/src/config/work"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: SITE.url, lastModified: now, priority: 1 },
    ...WORKS.map((work) => ({
      url: `${SITE.url}/work/${work.slug}`,
      lastModified: now,
      priority: 0.8,
    })),
  ]
}
