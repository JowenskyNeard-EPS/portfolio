import { About } from '@/components/sections/About'
import { Contact } from '@/components/sections/Contact'
import { Employment } from '@/components/sections/Employment'
import { Writing } from '@/components/sections/Writing'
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
      <Writing />
      <Contact />
    </main>
  )
}
