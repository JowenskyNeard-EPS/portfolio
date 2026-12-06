import dynamic from 'next/dynamic'

import { HorizonDivider } from '@/components/core/layout/HorizonDivider'
import { MainContent } from '@/components/core/layout/MainContent'
import { AboutBoat } from '@/components/sections/about/AboutBoat'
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

export default function Home() {
  return (
    <MainContent>
      <Hero />
      <HorizonDivider kind="bank" variant={0} />
      <About />
      <HorizonDivider kind="waterline">
        <AboutBoat />
      </HorizonDivider>
      <Skills />
      <HorizonDivider kind="bank" variant={1} />
      <Employment />
    </MainContent>
  )
}
