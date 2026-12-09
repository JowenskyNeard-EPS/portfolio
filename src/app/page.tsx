import dynamic from 'next/dynamic'

import { HorizonBoat } from '@/components/core/layout/HorizonBoat'
import { HorizonDivider } from '@/components/core/layout/HorizonDivider'
import { MainContent } from '@/components/core/layout/MainContent'
import { EmploymentSection } from '@/components/sections/employment/EmploymentSection'
import { Hero } from '@/components/sections/hero/Hero'
import { Skills } from '@/components/sections/skills/Skills'

const About = dynamic(() =>
  import('@/components/sections/about/About').then((mod) => ({ default: mod.About })),
)

export default function Home() {
  return (
    <MainContent>
      <Hero />
      <HorizonDivider kind="bank" variant={0} />
      <About />
      <HorizonDivider kind="waterline">
        <HorizonBoat />
      </HorizonDivider>
      <Skills />
      <HorizonDivider kind="waterline">
        <HorizonBoat position={0.3} />
      </HorizonDivider>
      <EmploymentSection />
    </MainContent>
  )
}
