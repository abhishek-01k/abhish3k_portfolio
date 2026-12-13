import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"

import { SITE } from "@/src/config/constants"

export const ogSize = { width: 1200, height: 630 }

const PAPER = "#F5F4EF"
const INK = "#0E1530"
const BLUE = "#1F3FD1"
const GRID = "#D9DDF0"

type Font = {
  name: string
  data: ArrayBuffer
  weight: 400 | 500 | 800
  style: "normal" | "italic"
}

/** Fetches one static Google font file at build time. Returns null if the network is unavailable. */
const loadFont = async (
  family: string,
  axis: string,
  font: Omit<Font, "data">
): Promise<Font | null> => {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:${axis}`
    ).then((res) => res.text())
    const url = css.match(
      /src: url\((.+?)\) format\('(opentype|truetype)'\)/
    )?.[1]
    if (!url) return null
    const data = await fetch(url).then((res) => res.arrayBuffer())
    return { ...font, data }
  } catch {
    return null
  }
}

export type OgCard = { title: string; line: string; kicker: string }

/**
 * Shared Open Graph / Twitter card in the Blueprint look.
 * With a `card` it shows a project in place of the name.
 */
export const renderOgImage = async (card?: OgCard) => {
  const fonts = (
    await Promise.all([
      loadFont("Bricolage Grotesque", "wght@800", {
        name: "Bricolage",
        weight: 800,
        style: "normal",
      }),
      loadFont("Instrument Serif", "ital@1", {
        name: "Instrument",
        weight: 400,
        style: "italic",
      }),
      loadFont("JetBrains Mono", "wght@500", {
        name: "JetBrains",
        weight: 500,
        style: "normal",
      }),
    ])
  ).filter((font): font is Font => font !== null)

  const avatar = await readFile(join(process.cwd(), "public", SITE.avatar))
    .then((file) => `data:image/jpeg;base64,${file.toString("base64")}`)
    .catch(() => null)

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "56px 64px",
        color: INK,
        backgroundColor: PAPER,
        backgroundImage: `linear-gradient(${GRID} 1px, transparent 1px), linear-gradient(90deg, ${GRID} 1px, transparent 1px)`,
        backgroundSize: "32px 32px, 32px 32px",
        fontFamily: "JetBrains, monospace",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 22,
        }}
      >
        <span style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatar}
              alt=""
              width={64}
              height={64}
              style={{ borderRadius: 999, border: `1px solid ${INK}` }}
            />
          ) : null}
          {SITE.domain}
        </span>
        <span
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 18px",
            border: `1px solid ${BLUE}`,
            borderRadius: 999,
            color: BLUE,
            backgroundColor: PAPER,
          }}
        >
          <span style={{ width: 9, height: 9, backgroundColor: BLUE }} />
          {SITE.openTo}
        </span>
      </div>

      {card ? (
        <span
          style={{
            fontFamily: "Bricolage, sans-serif",
            fontWeight: 800,
            fontSize: card.title.length > 9 ? 150 : 190,
            lineHeight: 0.9,
            letterSpacing: -8,
          }}
        >
          {card.title}
        </span>
      ) : (
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              fontFamily: "Bricolage, sans-serif",
              fontWeight: 800,
              fontSize: 176,
              lineHeight: 0.84,
              letterSpacing: -9,
            }}
          >
            {SITE.firstName}
          </span>
          <span
            style={{
              fontFamily: "Instrument, serif",
              fontStyle: "italic",
              fontSize: 196,
              lineHeight: 0.9,
              letterSpacing: -5,
              color: BLUE,
              paddingLeft: 280,
            }}
          >
            {SITE.lastName}
          </span>
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <span
          style={{
            fontFamily: "Bricolage, sans-serif",
            fontWeight: 800,
            fontSize: 36,
            letterSpacing: -1,
          }}
        >
          {card ? card.line : SITE.role}
        </span>
        <span
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 22,
          }}
        >
          <span style={{ width: 9, height: 9, backgroundColor: BLUE }} />
          {card ? `${card.kicker} · ${SITE.name}` : SITE.proof}
        </span>
      </div>
    </div>,
    { ...ogSize, fonts: fonts.length ? fonts : undefined }
  )
}
