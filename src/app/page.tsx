import { SectionTitle } from "@/src/components/blueprint"
import { NAV } from "@/src/config/constants"
import { CourseItStory } from "@/src/sections/courseit-story"
import { Hero } from "@/src/sections/hero"
import { Journey } from "@/src/sections/journey"
import { Pipeline } from "@/src/sections/pipeline"
import { PushGallery } from "@/src/sections/push-gallery"
import { Triggerfy } from "@/src/sections/triggerfy"

export default function Page() {
  return (
    <main id="top" className="pt-16">
      <Hero />
      <CourseItStory />
      <Pipeline />
      <PushGallery />
      <Triggerfy />
      <Journey />
      {NAV.slice(2).map((item) => (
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
