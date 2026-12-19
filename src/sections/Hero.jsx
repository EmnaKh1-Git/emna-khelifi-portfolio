import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, Mail, MapPin } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { portfolio } from '../data/portfolio.js'

const socialItems = [
  { label: 'GitHub', Icon: FaGithub, url: portfolio.socialLinks.github },
  { label: 'LinkedIn', Icon: FaLinkedinIn, url: portfolio.socialLinks.linkedin },
  { label: 'Email', Icon: Mail, url: portfolio.email ? `mailto:${portfolio.email}` : '' },
]

function Hero() {
  const roles = portfolio.roles
  const reduceMotion = useReducedMotion()
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayedRole, setDisplayedRole] = useState(roles[0])
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (reduceMotion || roles.length < 2) return undefined

    const currentRole = roles[roleIndex]
    const hasFinishedTyping = displayedRole === currentRole
    const delay = hasFinishedTyping && !isDeleting ? 1400 : isDeleting ? 45 : 85

    const timer = window.setTimeout(() => {
      if (hasFinishedTyping && !isDeleting) {
        setIsDeleting(true)
      } else if (isDeleting && displayedRole.length === 0) {
        setIsDeleting(false)
        setRoleIndex((index) => (index + 1) % roles.length)
      } else {
        setDisplayedRole((text) =>
          isDeleting ? text.slice(0, -1) : currentRole.slice(0, text.length + 1),
        )
      }
    }, delay)

    return () => window.clearTimeout(timer)
  }, [displayedRole, isDeleting, reduceMotion, roleIndex, roles])

  return (
    <section className="portfolio-hero" id="home">
      <div className="hero-grid" aria-hidden="true" />
      <motion.div
        className="hero-blob hero-blob-one"
        aria-hidden="true"
        animate={reduceMotion ? undefined : { x: [0, 28, -12, 0], y: [0, -24, 14, 0], scale: [1, 1.08, 0.96, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="hero-blob hero-blob-two"
        aria-hidden="true"
        animate={reduceMotion ? undefined : { x: [0, -20, 12, 0], y: [0, 18, -16, 0], scale: [1, 0.94, 1.06, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="portfolio-hero-content page-wrap"
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
      >
        <p className="hero-greeting">Hello there, I’m</p>
        <h1 className="hero-name">{portfolio.name}</h1>
        <p className="hero-title">{portfolio.role}</p>
        <p className="hero-role-line">
          <span className="hero-role-prefix">I’m a </span>
          <span className="typed-role" aria-hidden="true">
            {reduceMotion ? roles[0] : displayedRole}
            {!reduceMotion && <span className="typing-caret" />}
          </span>
          <span className="sr-only">{roles.join(', ')}</span>
        </p>
        <p className="hero-status">
          <span className="hero-status-dot" aria-hidden="true" />
          {portfolio.status}
        </p>
        <p className="hero-description">{portfolio.bio}</p>
        <p className="hero-location"><MapPin size={15} aria-hidden="true" />{portfolio.location}</p>

        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            View my work <ArrowDown size={16} aria-hidden="true" />
          </a>
          <a className="button button-quiet" href={portfolio.cvUrl} download>
            Download CV
          </a>
        </div>

        <ul className="hero-socials" aria-label="Social profiles">
          {socialItems.filter(({ url }) => url).map(({ label, Icon, url }) => (
            <li key={label}>
              <a
                className="hero-social-link"
                href={url}
                aria-label={label}
                title={label}
                target={url.startsWith('http') ? '_blank' : undefined}
                rel={url.startsWith('http') ? 'noopener noreferrer' : undefined}
              >
                <Icon size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
      <a className="hero-scroll-cue" href="#skills" aria-label="Scroll to skills">
        <span />
      </a>
    </section>
  )
}

export default Hero
