import { Fig, RolesPill, SectionHeader } from "@/src/components/blueprint"
import { BrandIcon, type BrandName } from "@/src/components/icons"
import { LocalTime } from "@/src/components/local-time"
import { Magnetic } from "@/src/components/motion/magnetic"
import { Reveal, RevealGroup } from "@/src/components/motion/reveal"
import { Needs } from "@/src/components/needs"
import { CONTACT, SITE } from "@/src/config/constants"

/** simple-icons has no LinkedIn mark, so LinkedIn stays text only. */
const ICONS: Record<string, BrandName | undefined> = {
  GitHub: "github",
  X: "x",
  Instagram: "instagram",
}

const Letters = ({ text }: { text: string }) =>
  text.split("").map((ch, i) => (
    <Reveal as="span" blur key={i} className="inline-block">
      {ch}
    </Reveal>
  ))

/** F9. Contact: big type, one email, three links, Bangalore time. */
export const Contact = () => (
  <section
    id="contact"
    data-nav="#contact"
    className="relative scroll-mt-16 overflow-hidden"
  >
    <div className="mx-auto flex min-h-[calc(100svh-64px)] max-w-[1440px] flex-col px-5 pt-16 pb-20 lg:px-16 lg:pt-28 lg:pb-24">
      <SectionHeader
        index="06"
        title={CONTACT.title}
        subtitle={CONTACT.subtitle}
      >
        <Reveal as="span" className="flex self-center sm:ml-auto">
          <RolesPill>{SITE.openTo}</RolesPill>
        </Reveal>
      </SectionHeader>

      <RevealGroup
        as="h2"
        gap={0.06}
        aria-label={`${CONTACT.lead} ${CONTACT.accent}`}
        className="talk mt-10 leading-none font-extrabold tracking-[-0.06em] whitespace-nowrap lg:mt-6"
      >
        <span aria-hidden>
          <Letters text={CONTACT.lead} />
        </span>{" "}
        <em
          aria-hidden
          className="font-serif font-normal tracking-[-0.03em] text-blue"
        >
          <Letters text={CONTACT.accent} />
        </em>
      </RevealGroup>

      <div className="mt-10 mb-12 flex flex-wrap items-end justify-between gap-8 lg:mt-14 lg:mb-16">
        <Reveal>
          <Magnetic className="block" strength={0.2}>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex min-h-11 items-center text-[6.3vw] leading-tight font-semibold tracking-[-0.03em] hover:text-deep sm:text-4xl lg:text-[54px]"
            >
              <span className="border-b-2 border-blue pb-1.5">
                {SITE.email} ↗
              </span>
            </a>
          </Magnetic>
        </Reveal>
        <Needs className="h-28 w-24">photo</Needs>
      </div>

      <Reveal className="mt-auto flex flex-wrap items-end justify-between gap-x-10 gap-y-8 border-t border-ink pt-6">
        <ul className="flex flex-wrap gap-x-7 gap-y-3 text-2xl font-semibold tracking-[-0.02em] lg:gap-x-11 lg:text-4xl">
          {SITE.socials.map((social) => {
            const icon = ICONS[social.label]
            return (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-3 hover:text-deep"
                >
                  {icon ? (
                    <BrandIcon name={icon} className="text-[0.8em]" />
                  ) : null}
                  {social.label}
                </a>
              </li>
            )
          })}
        </ul>
        <p className="font-mono text-xs text-ink/70 sm:text-right">
          <b className="block font-sans text-3xl leading-none font-bold tracking-[-0.03em] text-ink tabular-nums lg:text-[44px]">
            <LocalTime />
          </b>
          <span className="mt-2 block">{CONTACT.timeLabel}</span>
        </p>
      </Reveal>
    </div>
    <Fig label="06" />
  </section>
)
