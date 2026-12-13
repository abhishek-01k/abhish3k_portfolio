import { Contact } from "@/src/sections/contact"
import { CourseItStory } from "@/src/sections/courseit-story"
import { Hero } from "@/src/sections/hero"
import { Journey } from "@/src/sections/journey"
import { Pipeline } from "@/src/sections/pipeline"
import { Projects } from "@/src/sections/projects"
import { PushGallery } from "@/src/sections/push-gallery"
import { Triggerfy } from "@/src/sections/triggerfy"
import { Wins } from "@/src/sections/wins"

export default function Page() {
  return (
    <main id="top" className="pt-16">
      <Hero />
      <CourseItStory />
      <Pipeline />
      <PushGallery />
      <Triggerfy />
      <Journey />
      <Projects />
      <Wins />
      <Contact />
    </main>
  )
}
