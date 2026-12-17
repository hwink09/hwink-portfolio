import { AboutSection } from '@/components/sections/about/about-section'
import { ContactSection } from '@/components/sections/contact/contact-section'
import { HeroSection } from '@/components/sections/hero/hero-section'
import { ProjectsSection } from '@/components/sections/projects/projects-section'
import { SkillsSection } from '@/components/sections/skills/skills-section'

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </main>
  )
}
