"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { BrandIcon } from "@/src/components/icons"
import { NAV, SITE } from "@/src/config/constants"
import { cn, withBasePath } from "@/src/lib/utils"

const ICON_LINKS = SITE.socials.filter(
  (s) => s.label === "Instagram" || s.label === "GitHub"
)

/** Fixed top bar: monogram, six section links, two social icons. The active link follows the scroll. */
export const TopBar = () => {
  const [seen, setActive] = useState("")
  const pathname = usePathname()
  // on a project page the Work link stays lit
  const active = pathname.startsWith("/work") ? "#work" : seen

  useEffect(() => {
    const all = document.querySelectorAll<HTMLElement>("[data-nav]")

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            setActive((entry.target as HTMLElement).dataset.nav ?? "")
        })
      },
      { rootMargin: "-45% 0px -50% 0px" }
    )
    all.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-ink bg-paper">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-5 font-mono text-[11px] font-medium sm:text-[13px] lg:px-16">
        <Link href="/#top" className="flex items-center gap-2.5">
          <Image
            src={withBasePath(SITE.avatar)}
            alt={SITE.name}
            width={32}
            height={32}
            className="size-8 rounded-full border border-ink object-cover"
          />
          <span className="hidden sm:inline">{SITE.domain}</span>
        </Link>
        <div className="flex items-center">
          <nav
            aria-label="Sections"
            className="flex gap-3 max-[359px]:gap-2 max-[359px]:text-[10px] sm:gap-[30px]"
          >
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={`/${item.href}`}
                aria-current={active === item.href ? "true" : undefined}
                className={cn(
                  "border-b border-transparent py-0.5 text-ink/70 hover:text-deep",
                  active === item.href && "border-blue text-blue"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="ml-6 hidden gap-4 border-l border-ink pl-6 text-[17px] lg:flex">
            {ICON_LINKS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="hover:text-deep"
              >
                <BrandIcon
                  name={s.label === "Instagram" ? "instagram" : "github"}
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
