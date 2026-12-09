import dynamic from 'next/dynamic'

import { HorizonBoat } from '@/components/core/layout/HorizonBoat'
import { HorizonDivider } from '@/components/core/layout/HorizonDivider'
import { MainContent } from '@/components/core/layout/MainContent'
import { EmploymentSection } from '@/components/sections/employment/EmploymentSection'
import { Hero } from '@/components/sections/hero/Hero'
import { Skills } from '@/components/sections/skills/Skills'
import { WorkSection } from '@/components/sections/work/WorkSection'

const About = dynamic(() =>
  import('@/components/sections/about/About').then((mod) => ({ default: mod.About })),
)

const BOAT_POSITIONS = {
  afterAbout: 0.775,
  afterWork: 0.52,
  afterSkills: 0.3,
} as const

export default function Home() {
  return (
    <MainContent>
      <Hero />
      <HorizonDivider kind="bank" variant={0} />
      <About />
      <HorizonDivider kind="waterline">
        <HorizonBoat position={BOAT_POSITIONS.afterAbout} />
      </HorizonDivider>
      <WorkSection />
      <HorizonDivider kind="waterline">
        <HorizonBoat position={BOAT_POSITIONS.afterWork} />
      </HorizonDivider>
      <Skills />
      <HorizonDivider kind="waterline">
        <HorizonBoat position={BOAT_POSITIONS.afterSkills} />
      </HorizonDivider>
      <EmploymentSection />
    </MainContent>
  )
}
