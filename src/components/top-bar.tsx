"use client"

import { useEffect, useState } from "react"

import { NAV, SITE } from "@/src/config/constants"
import { cn } from "@/src/lib/utils"

/** Fixed top bar: site name and four section links. The active link follows the scroll. */
export const TopBar = () => {
  const [active, setActive] = useState("")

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
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-5 font-mono text-xs font-medium sm:text-[13px] lg:px-16">
        <a href="#top">{SITE.domain}</a>
        <nav aria-label="Sections" className="flex gap-4 sm:gap-8">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={active === item.href ? "true" : undefined}
              className={cn(
                "border-b border-transparent text-ink/70 hover:text-deep",
                active === item.href && "border-blue text-blue"
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
