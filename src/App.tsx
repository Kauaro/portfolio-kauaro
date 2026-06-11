import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { AutomationSection } from './components/sections/AutomationSection'
import { ContactSection } from './components/sections/ContactSection'
import { ExperienceSection } from './components/sections/ExperienceSection'
import { HeroSection } from './components/sections/HeroSection'
import { OutcomesSection } from './components/sections/OutcomesSection'
import { ProcessSection } from './components/sections/ProcessSection'
import { ProjectsSection } from './components/sections/ProjectsSection'
import { ServicesSection } from './components/sections/ServicesSection'
import { TechSection } from './components/sections/TechSection'

function App() {
  return (
    <div className="site-shell">
      <Header />
      <main>
        <HeroSection />
        <ProjectsSection />
        <ExperienceSection />
        <ServicesSection />
        <AutomationSection />
        <OutcomesSection />
        <TechSection />
        <ProcessSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
