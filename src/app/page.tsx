import dynamic from 'next/dynamic'

import { MainContent } from '@/components/core/layout/MainContent'
import { Hero } from '@/components/sections/hero/Hero'
import { Skills } from '@/components/sections/skills/Skills'

const About = dynamic(() =>
  import('@/components/sections/about/About').then((mod) => ({ default: mod.About })),
)

const Employment = dynamic(() =>
  import('@/components/sections/employment/Employment').then((mod) => ({
    default: mod.Employment,
  })),
)

const Contact = dynamic(() =>
  import('@/components/sections/contact/Contact').then((mod) => ({
    default: mod.Contact,
  })),
)

export default function Home() {
  return (
    <MainContent>
      <Hero />
      <About />
      <Skills />
      <Employment />
      <Contact />
    </MainContent>
  )
}
