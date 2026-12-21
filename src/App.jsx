import { portfolio } from './data/portfolio.js'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import AskEmnaWidget from './components/AskEmnaWidget.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import ContactSection from './sections/ContactSection.jsx'
import AboutSection from './sections/AboutSection.jsx'
import Hero from './sections/Hero.jsx'
import { ExperienceSection, ProjectsSection, SkillsSection } from './sections/PortfolioSections.jsx'

function App() {
  return (
    <>
      <ScrollProgress />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />

      <main id="main-content">
        <Hero />
        <div className="page-wrap">
          <AboutSection about={portfolio.about} bio={portfolio.bio} />
          <SkillsSection skills={portfolio.skills} />
          <ProjectsSection projects={portfolio.projects} />
          <ExperienceSection experience={portfolio.experience} education={portfolio.education} />
        </div>

        <ContactSection />
      </main>
      <Footer />
      <AskEmnaWidget />
    </>
  )
}

export default App
