import { ExternalLink, Sparkles } from 'lucide-react'
import { Atom, Code2, Database, GraduationCap, Server, Terminal, Wrench } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import SectionHeading from '../components/SectionHeading.jsx'
import ProjectMediaGallery from '../components/ProjectMediaGallery.jsx'
import QuickSummaryPanel from '../components/QuickSummaryPanel.jsx'
import { requestAssistant } from '../services/assistant.js'

const skillIcons = {
  Frontend: Code2,
  Backend: Server,
  Databases: Database,
  'Programming Languages': Code2,
  'AI / ML': Atom,
  'Cloud & DevOps': Wrench,
  'Testing & Security': Terminal,
  'Data & BI': Database,
}

const categoryVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.42, ease: 'easeOut' } },
}

export function SkillsSection({ skills }) {
  const reduceMotion = useReducedMotion()

  return (
    <section className="content-section" id="skills" aria-labelledby="skills-heading">
      <SectionHeading id="skills-heading" number="02" eyebrow="Skills" title="Skills & tools" />
      <motion.div
        className="skill-categories"
        variants={categoryVariants}
        initial={reduceMotion ? false : 'hidden'}
        whileInView={reduceMotion ? undefined : 'visible'}
        viewport={{ once: true, amount: 0.15 }}
      >
        {skills.map((group) => (
          <motion.section className="skill-category" key={group.category} variants={cardVariants}>
            <h3>{group.category}</h3>
            <motion.div className="skill-card-list" variants={categoryVariants}>
              {group.items.map((skill) => {
                const Icon = skillIcons[group.category] ?? Code2

                return (
                  <motion.article className="skill-card" key={skill} variants={cardVariants}>
                    <span className="skill-card-icon" aria-hidden="true">
                      <Icon size={18} strokeWidth={1.8} />
                    </span>
                    <span>{skill}</span>
                  </motion.article>
                )
              })}
            </motion.div>
          </motion.section>
        ))}
      </motion.div>
    </section>
  )
}

export function ProjectsSection({ projects }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [expandedProjects, setExpandedProjects] = useState(() => new Set())
  const [expandedAiProjects, setExpandedAiProjects] = useState(() => new Set())
  const [loadingAiProjects, setLoadingAiProjects] = useState(() => new Set())
  const [aiSummaries, setAiSummaries] = useState({})
  const [aiSummaryErrors, setAiSummaryErrors] = useState({})
  const aiSummaryRequestsRef = useRef(new Set())
  const reduceMotion = useReducedMotion()
  const categories = ['All', ...new Set(projects.map((project) => project.category))]
  const visibleProjects = activeCategory === 'All'
    ? projects
    : projects.filter((project) => project.category === activeCategory)

  function toggleProjectSummary(projectName) {
    setExpandedProjects((currentProjects) => {
      const nextProjects = new Set(currentProjects)

      if (nextProjects.has(projectName)) {
        nextProjects.delete(projectName)
      } else {
        nextProjects.add(projectName)
      }

      return nextProjects
    })
  }

  function toggleAiSummary(project) {
    const isExpanded = expandedAiProjects.has(project.id)

    setExpandedAiProjects((currentProjects) => {
      const nextProjects = new Set(currentProjects)

      if (isExpanded) {
        nextProjects.delete(project.id)
      } else {
        nextProjects.add(project.id)
      }

      return nextProjects
    })

    if (isExpanded || aiSummaries[project.id] || aiSummaryRequestsRef.current.has(project.id)) {
      return
    }

    aiSummaryRequestsRef.current.add(project.id)
    setLoadingAiProjects((currentProjects) => new Set(currentProjects).add(project.id))
    setAiSummaryErrors((currentErrors) => {
      const nextErrors = { ...currentErrors }
      delete nextErrors[project.id]
      return nextErrors
    })

    requestAssistant({ mode: 'summarize', projectId: project.id })
      .then((answer) => {
        setAiSummaries((currentSummaries) => ({ ...currentSummaries, [project.id]: answer }))
      })
      .catch(() => {
        setAiSummaryErrors((currentErrors) => ({
          ...currentErrors,
          [project.id]: 'The AI is busy or unavailable right now. Here’s the quick summary instead.',
        }))
        setExpandedProjects((currentProjects) => new Set(currentProjects).add(project.name))
      })
      .finally(() => {
        aiSummaryRequestsRef.current.delete(project.id)
        setLoadingAiProjects((currentProjects) => {
          const nextProjects = new Set(currentProjects)
          nextProjects.delete(project.id)
          return nextProjects
        })
      })
  }

  return (
    <section className="content-section" id="projects" aria-labelledby="work-heading">
      <SectionHeading id="work-heading" number="03" eyebrow="Projects" title="Projects" />
      <div className="project-filters" role="group" aria-label="Filter projects by category">
        {categories.map((category) => (
          <button
            className={activeCategory === category ? 'project-filter is-active' : 'project-filter'}
            type="button"
            key={category}
            aria-pressed={activeCategory === category}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <motion.div className="project-grid" layout={!reduceMotion}>
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, index) => {
            const summaryId = `project-summary-${index}`
            const isSummaryExpanded = expandedProjects.has(project.name)

            return (
              <motion.article
                className="project-card"
                key={project.name}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: 12 }}
                whileHover={reduceMotion ? undefined : { y: -5 }}
                transition={{ duration: 0.24, ease: 'easeOut' }}
              >
                <ProjectMediaGallery
                  id={`project-media-${project.id}`}
                  media={project.media}
                  projectName={project.name}
                  fallbackImage={project.image}
                  fallbackAlt={project.imageAlt}
                />
                <div className="project-card-content">
                  <div className="project-card-heading">
                    <div className="project-card-title">
                      <h3>{project.name}</h3>
                      {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
                    </div>
                    <div className="project-card-badges">
                      <span className="project-category">{project.category}</span>
                      {project.featured && <span className="project-featured">Featured</span>}
                    </div>
                  </div>
                  <p className="project-tag">{project.tag}</p>
                  <p className="project-description">{project.description}</p>
                  <button
                    className="quick-summary-toggle ai-summary-toggle"
                    type="button"
                    aria-expanded={expandedAiProjects.has(project.id)}
                    aria-controls={`ai-summary-${project.id}`}
                    onClick={() => toggleAiSummary(project)}
                  >
                    <Sparkles size={15} aria-hidden="true" />
                    AI summary
                  </button>
                  {expandedAiProjects.has(project.id) && (
                    <div
                      className="ai-project-summary"
                      id={`ai-summary-${project.id}`}
                      aria-busy={loadingAiProjects.has(project.id)}
                    >
                      {loadingAiProjects.has(project.id) && <SummarySkeleton />}
                      {aiSummaries[project.id] && (
                        <>
                          <TypingAnswer answer={aiSummaries[project.id]} />
                          <p className="ai-generated-note">AI-generated from my portfolio content.</p>
                        </>
                      )}
                      {aiSummaryErrors[project.id] && (
                        <p className="ai-summary-error" role="status">
                          {aiSummaryErrors[project.id]}
                        </p>
                      )}
                    </div>
                  )}
                  <button
                    className="quick-summary-toggle"
                    type="button"
                    aria-expanded={isSummaryExpanded}
                    aria-controls={summaryId}
                    onClick={() => toggleProjectSummary(project.name)}
                  >
                    <Sparkles size={15} aria-hidden="true" />
                    Quick summary
                  </button>
                  <QuickSummaryPanel
                    id={summaryId}
                    summary={project.summary}
                    expanded={isSummaryExpanded}
                    reduceMotion={reduceMotion}
                  />
                  <ul className="project-tech-list" aria-label={`${project.name} technologies`}>
                    {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                  </ul>
                  {(project.liveUrl || project.githubUrl) && (
                    <div className="project-actions">
                      <ProjectAction label="Live Demo" url={project.liveUrl} />
                      <ProjectAction label="GitHub" url={project.githubUrl} />
                    </div>
                  )}
                </div>
              </motion.article>
            )
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}

function SummarySkeleton() {
  return (
    <div className="ai-summary-skeleton" role="status" aria-label="Generating AI summary">
      <span className="visually-hidden">Generating AI summary…</span>
      <span className="ai-summary-skeleton-line" aria-hidden="true" />
      <span className="ai-summary-skeleton-line" aria-hidden="true" />
      <span className="ai-summary-skeleton-line is-short" aria-hidden="true" />
    </div>
  )
}

function TypingAnswer({ answer }) {
  const [displayedAnswer, setDisplayedAnswer] = useState('')

  useEffect(() => {
    let position = 0
    const intervalId = window.setInterval(() => {
      position = Math.min(position + 4, answer.length)
      setDisplayedAnswer(answer.slice(0, position))

      if (position === answer.length) {
        window.clearInterval(intervalId)
      }
    }, 20)

    return () => window.clearInterval(intervalId)
  }, [answer])

  return (
    <>
      <p className="ai-project-answer" aria-hidden="true">{displayedAnswer}</p>
      <p className="visually-hidden" aria-live="polite">{answer}</p>
    </>
  )
}

function ProjectAction({ label, url }) {
  return url ? (
    <a className="project-action" href={url} target="_blank" rel="noopener noreferrer">
      {label}<ExternalLink size={14} aria-hidden="true" />
    </a>
  ) : null
}

export function ExperienceSection({ experience, education }) {
  const reduceMotion = useReducedMotion()

  return (
    <section className="content-section" id="experience" aria-labelledby="experience-heading">
      <SectionHeading id="experience-heading" number="04" eyebrow="Experience" title="Experience" />
      <div className="experience-timeline">
        {experience.map((item, index) => (
          <div className="timeline-item" key={`${item.role}-${item.company}`}>
            <motion.article
              className="timeline-card"
              initial={reduceMotion ? false : { opacity: 0, y: 22, x: index % 2 === 0 ? -16 : 16 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (index % 2) * 0.08, ease: 'easeOut' }}
            >
              <span className="timeline-dot" aria-hidden="true" />
              <div className="experience-meta">
                <span>{item.company}</span>
                <span>{item.period}</span>
              </div>
              <h3>{item.role}</h3>
              <p className="experience-project">{item.project}</p>
              <ul className="experience-highlights">
                {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </motion.article>
          </div>
        ))}
      </div>

      <div className="education-block">
        <div className="education-heading">
          <GraduationCap size={19} aria-hidden="true" />
          <h3>Education</h3>
        </div>
        <div className="education-list">
          {education.map((item) => (
            <article className="education-card" key={`${item.program}-${item.institution}`}>
              <div className="education-card-heading">
                <div>
                  <h4>{item.program}</h4>
                  <p>{item.institution}</p>
                </div>
                <span>{item.period}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
