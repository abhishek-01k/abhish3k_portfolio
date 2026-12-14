import { SITE } from "@/src/config/constants"
import { ogSize, renderOgImage } from "@/src/lib/og"

export const dynamic = "force-static"

export const alt = SITE.title
export const size = ogSize
export const contentType = "image/png"

export default function OpengraphImage() {
  return renderOgImage()
}
