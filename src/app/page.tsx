import { About } from '@/components/sections/About'
import { Employment } from '@/components/sections/Employment'
import { Hero } from '@/components/sections/Hero'
import { Skills } from '@/components/sections/Skills'
import { Work } from '@/components/sections/Work'

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Work />
      <Skills />
      <Employment />
    </main>
  )
}
