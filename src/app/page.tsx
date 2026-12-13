import { About } from "@/src/sections/about"
import { Contact } from "@/src/sections/contact"
import { Footer } from "@/src/sections/footer"
import { Hero } from "@/src/sections/hero"
import { Journey } from "@/src/sections/journey"
import { Wins } from "@/src/sections/wins"
import { WorkTiles } from "@/src/sections/work-tiles"

export default function Page() {
  return (
    <>
      <main id="top" className="pt-16">
        <Hero />
        <About />
        <WorkTiles />
        <Journey />
        <Wins />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
