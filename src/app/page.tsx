import dynamic from 'next/dynamic'

import { MainContent } from '@/components/core/MainContent'
import { Hero } from '@/components/sections/Hero'

const About = dynamic(() =>
  import('@/components/sections/About').then((mod) => ({ default: mod.About })),
)

const Work = dynamic(() =>
  import('@/components/sections/Work').then((mod) => ({ default: mod.Work })),
)

const Skills = dynamic(() =>
  import('@/components/sections/Skills').then((mod) => ({
    default: mod.Skills,
  })),
)

const Employment = dynamic(() =>
  import('@/components/sections/Employment').then((mod) => ({
    default: mod.Employment,
  })),
)

const Writing = dynamic(() =>
  import('@/components/sections/Writing').then((mod) => ({
    default: mod.Writing,
  })),
)

const Contact = dynamic(() =>
  import('@/components/sections/Contact').then((mod) => ({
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
