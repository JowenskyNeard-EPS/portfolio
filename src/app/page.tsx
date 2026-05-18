import dynamic from 'next/dynamic'

import { MainContent } from '@/components/core/layout/MainContent'
import { Hero } from '@/components/sections/hero/Hero'

const About = dynamic(() =>
  import('@/components/sections/about/About').then((mod) => ({ default: mod.About })),
)

const Work = dynamic(() =>
  import('@/components/sections/work/Work').then((mod) => ({ default: mod.Work })),
)

const Skills = dynamic(() =>
  import('@/components/sections/skills/Skills').then((mod) => ({
    default: mod.Skills,
  })),
)

const Employment = dynamic(() =>
  import('@/components/sections/employment/Employment').then((mod) => ({
    default: mod.Employment,
  })),
)

const Writing = dynamic(() =>
  import('@/components/sections/writing/Writing').then((mod) => ({
    default: mod.Writing,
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
      <Work />
      <Skills />
      <Employment />
      <Writing />
      <Contact />
    </MainContent>
  )
}
