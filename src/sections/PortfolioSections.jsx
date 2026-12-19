import { ExternalLink } from 'lucide-react'
import { Atom, Code2, Database, GraduationCap, Server, Terminal, Wrench } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import SectionHeading from '../components/SectionHeading.jsx'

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
  const reduceMotion = useReducedMotion()
  const categories = ['All', ...new Set(projects.map((project) => project.category))]
  const visibleProjects = activeCategory === 'All'
    ? projects
    : projects.filter((project) => project.category === activeCategory)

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
          {visibleProjects.map((project) => (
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
              <div className="project-thumbnail">
                {project.image && (
                  <img
                    src={project.image}
                    alt={project.imageAlt ?? `${project.name} preview`}
                    loading="lazy"
                    decoding="async"
                  />
                )}
              </div>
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
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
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
