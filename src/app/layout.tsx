import type { Metadata, Viewport } from "next"
import {
  Bricolage_Grotesque,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google"

import "./globals.css"
import { SmoothScroll } from "@/src/components/smooth-scroll"
import { TopBar } from "@/src/components/top-bar"
import { SITE } from "@/src/config/constants"
import { cn, withBasePath } from "@/src/lib/utils"

const fontSans = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
})
const fontSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument",
})
const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
})

const siteIcon = withBasePath("/Abhishek_logo.png")

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s · ${SITE.name}`,
  },
  applicationName: SITE.name,
  description: SITE.description,
  authors: [{ name: SITE.name, url: SITE.url }],
  keywords: [
    "Abhishek Kumar",
    "abhish3k",
    "software engineer",
    "full-stack engineer",
    "AI engineer",
    "forward deployed engineer",
    "CourseIt",
    "Push Chain",
    "Bangalore",
  ],
  icons: { icon: siteIcon, shortcut: siteIcon, apple: siteIcon },
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    creator: "@abhish_3k",
    title: SITE.title,
    description: SITE.description,
  },
}

export const viewport: Viewport = {
  themeColor: "#F5F4EF",
  colorScheme: "light",
}

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  url: SITE.url,
  email: `mailto:${SITE.email}`,
  jobTitle: SITE.role,
  worksFor: { "@type": "Organization", name: "CourseIt" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bangalore",
    addressCountry: "IN",
  },
  sameAs: SITE.socials.map((s) => s.href),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "antialiased",
        fontSans.variable,
        fontSerif.variable,
        fontMono.variable
      )}
    >
      <body>
        {/* without JavaScript nothing would ever scroll in: show it all */}
        <noscript>
          <style>{`[data-rv]{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <SmoothScroll>
          <TopBar />
          {children}
        </SmoothScroll>
      </body>
    </html>
  )
}
