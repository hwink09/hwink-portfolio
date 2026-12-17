import { AboutSection } from '@/components/sections/about/about-section'
import { HeroSection } from '@/components/sections/hero/hero-section'
import { SkillsSection } from '@/components/sections/skills/skills-section'

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
    </main>
  )
}
