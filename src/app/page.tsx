import { About } from "@/src/sections/about"
import { Contact } from "@/src/sections/contact"
import { CourseItStory } from "@/src/sections/courseit-story"
import { Footer } from "@/src/sections/footer"
import { Hero } from "@/src/sections/hero"
import { Journey } from "@/src/sections/journey"
import { Pipeline } from "@/src/sections/pipeline"
import { Projects } from "@/src/sections/projects"
import { PushGallery } from "@/src/sections/push-gallery"
import { Triggerfy } from "@/src/sections/triggerfy"
import { Wins } from "@/src/sections/wins"
import { WorkIntro } from "@/src/sections/work-intro"

export default function Page() {
  return (
    <>
      <main id="top" className="pt-16">
        <Hero />
        <About />
        <WorkIntro />
        <CourseItStory />
        <Pipeline />
        <Triggerfy />
        <PushGallery />
        <Projects />
        <Journey />
        <Wins />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
