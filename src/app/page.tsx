import { SectionTitle } from "@/src/components/blueprint"
import { NAV } from "@/src/config/constants"
import { Hero } from "@/src/sections/hero"

export default function Page() {
  return (
    <main id="top" className="pt-16">
      <Hero />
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
