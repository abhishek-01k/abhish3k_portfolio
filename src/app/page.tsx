import { About } from "@/src/sections/about"
import { Contact } from "@/src/sections/contact"
import { Footer } from "@/src/sections/footer"
import { Hero } from "@/src/sections/hero"
import { Journey } from "@/src/sections/journey"
import { Projects } from "@/src/sections/projects"
import { Wins } from "@/src/sections/wins"
import { Work } from "@/src/sections/work"

export default function Page() {
  return (
    <>
      <main id="top" className="pt-16">
        <Hero />
        <About />
        <Work />
        <Projects />
        <Journey />
        <Wins />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
