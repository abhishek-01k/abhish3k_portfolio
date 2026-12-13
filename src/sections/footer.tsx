import { FOOTER, SITE } from "@/src/config/constants"

/** Small footer: name, year, links, back to top. */
export const Footer = () => (
  <footer className="border-t border-ink">
    <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-6 font-mono text-[13px] font-medium lg:px-16">
      <span>
        {SITE.name} · © {FOOTER.year}
      </span>
      <ul className="flex flex-wrap gap-x-4 text-ink/70">
        {SITE.socials.map((social) => (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 min-w-11 items-center justify-center hover:text-deep"
            >
              {social.label}
            </a>
          </li>
        ))}
      </ul>
      <a
        href="#top"
        className="inline-flex min-h-11 items-center hover:text-deep"
      >
        {FOOTER.top} ↑
      </a>
    </div>
  </footer>
)
