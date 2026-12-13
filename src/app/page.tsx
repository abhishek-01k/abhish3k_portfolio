import { SectionTitle } from "@/src/components/blueprint"
import { NAV, SITE } from "@/src/config/constants"

export default function Page() {
  return (
    <main id="top" className="pt-16">
      <section className="mx-auto flex min-h-[calc(100svh-64px)] max-w-[1440px] flex-col justify-center px-5 lg:px-16">
        <SectionTitle title={SITE.name}>{SITE.role}</SectionTitle>
      </section>
      {NAV.map((item) => (
        <section
          key={item.href}
          id={item.href.slice(1)}
          data-nav={item.href}
          className="mx-auto min-h-[60svh] max-w-[1440px] px-5 py-24 lg:px-16"
        >
          <SectionTitle title={item.label} />
        </section>
      ))}
    </main>
  )
}
