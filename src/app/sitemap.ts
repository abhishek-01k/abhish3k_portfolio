import type { MetadataRoute } from "next"

import { SITE } from "@/src/config/constants"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE.url, lastModified: new Date(), priority: 1 }]
}
