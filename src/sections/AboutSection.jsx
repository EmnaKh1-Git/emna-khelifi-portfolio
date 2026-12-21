import { motion, useReducedMotion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { useState } from 'react'
import SectionHeading from '../components/SectionHeading.jsx'
import QuickSummaryPanel from '../components/QuickSummaryPanel.jsx'

function AboutSection({ about, bio }) {
  const reduceMotion = useReducedMotion()
  const [isSummaryExpanded, setIsSummaryExpanded] = useState(false)

  return (
    <section className="content-section about-section" id="about" aria-labelledby="about-heading">
      <SectionHeading id="about-heading" number="01" eyebrow="About" title="The person behind the pixels" />
      <div className="about-layout">
        <motion.div
          className="about-photo-frame"
          initial={reduceMotion ? false : { opacity: 0, x: -24 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <img
            className="about-photo"
            src={about.photo.src}
            alt={about.photo.alt}
            loading="lazy"
            decoding="async"
          />
        </motion.div>
        <motion.div
          className="about-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.08, ease: 'easeOut' }}
        >
          <p className="about-intro">{bio}</p>
          <button
            className="quick-summary-toggle"
            type="button"
            aria-expanded={isSummaryExpanded}
            aria-controls="profile-summary"
            onClick={() => setIsSummaryExpanded((expanded) => !expanded)}
          >
            <Sparkles size={15} aria-hidden="true" />
            Summarize my profile
          </button>
          <QuickSummaryPanel
            id="profile-summary"
            summary={about.summary}
            expanded={isSummaryExpanded}
            reduceMotion={reduceMotion}
          />
          <div className="about-stats" role="group" aria-label="Quick facts">
            {about.stats.map((stat) => (
              <div className="about-stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
          <div className="about-languages" aria-labelledby="languages-heading">
            <h3 id="languages-heading">Languages</h3>
            <ul>
              {about.languages.map(({ name, level }) => (
                <li key={name}>
                  <span>{name}</span>
                  <span>{level}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutSection
