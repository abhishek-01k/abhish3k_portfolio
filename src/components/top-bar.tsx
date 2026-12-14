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

/**
 * Fixed top bar: avatar, six section links, two social icons.
 * Under 768px the links move into a full-screen sheet behind a menu button.
 * The active link follows the scroll.
 */
export const TopBar = () => {
  const [seen, setActive] = useState("")
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  // on a job or project page its section link stays lit
  const active = pathname.startsWith("/work")
    ? "#work"
    : pathname.startsWith("/projects")
      ? "#projects"
      : seen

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
  }, [pathname])

  // the open sheet locks the page behind it and closes on Escape
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.documentElement.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.documentElement.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-ink bg-paper">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-5 font-mono text-[13px] font-medium lg:px-16">
        <Link
          href="/#top"
          onClick={() => setOpen(false)}
          className="flex min-h-11 items-center gap-2.5"
        >
          <Image
            src={withBasePath(SITE.avatar)}
            alt={SITE.name}
            width={32}
            height={32}
            className="size-8 rounded-full border border-ink object-cover"
          />
          <span>{SITE.domain}</span>
        </Link>

        <div className="hidden items-center md:flex">
          <nav aria-label="Sections" className="flex gap-6 lg:gap-[30px]">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={`/${item.href}`}
                aria-current={active === item.href ? "true" : undefined}
                className="group inline-flex min-h-11 items-center text-ink/70 hover:text-deep"
              >
                <span
                  className={cn(
                    "border-b border-transparent py-0.5",
                    active === item.href && "border-blue text-blue"
                  )}
                >
                  {item.label}
                </span>
              </Link>
            ))}
          </nav>
          <div className="ml-6 hidden gap-1 border-l border-ink pl-4 text-[17px] lg:flex">
            {ICON_LINKS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="grid size-11 place-items-center hover:text-deep"
              >
                <BrandIcon
                  name={s.label === "Instagram" ? "instagram" : "github"}
                />
              </a>
            ))}
          </div>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="menu-sheet"
          onClick={() => setOpen((v) => !v)}
          className="menu-btn grid md:hidden"
        >
          <i />
          <i />
        </button>
      </div>

      {open ? (
        <div
          id="menu-sheet"
          data-lenis-prevent
          className="fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col overflow-y-auto border-t border-ink bg-paper px-5 pt-4 pb-8 md:hidden"
        >
          <nav aria-label="Sections" className="flex flex-col">
            {NAV.map((item, i) => (
              <Link
                key={item.href}
                href={`/${item.href}`}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex min-h-16 items-center gap-4 border-b border-ink text-[40px] leading-none font-extrabold tracking-[-0.04em]",
                  active === item.href && "text-blue"
                )}
              >
                <span className="font-mono text-xs font-medium tracking-[0.06em] text-blue">
                  0{i + 1}
                </span>
                <span className="font-sans">{item.label}</span>
              </Link>
            ))}
          </nav>
          <a
            href={`mailto:${SITE.email}`}
            className="btn btn-primary mt-8 w-full font-sans"
          >
            Email me
          </a>
          <ul className="mt-auto flex flex-wrap gap-x-6 pt-8">
            {SITE.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center text-ink/70"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  )
}
