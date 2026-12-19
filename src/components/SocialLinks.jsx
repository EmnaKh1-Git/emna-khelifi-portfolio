import { Mail } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { portfolio } from '../data/portfolio.js'

const links = [
  { label: 'GitHub', Icon: FaGithub, url: portfolio.socialLinks.github },
  { label: 'LinkedIn', Icon: FaLinkedinIn, url: portfolio.socialLinks.linkedin },
  { label: 'Email', Icon: Mail, url: portfolio.email ? `mailto:${portfolio.email}` : '' },
]

function SocialLinks({ className = '', iconOnly = false }) {
  return (
    <ul className={`shared-social-links ${iconOnly ? 'is-icon-only' : ''} ${className}`.trim()}>
      {links.filter(({ url }) => url).map(({ label, Icon, url }) => (
        <li key={label}>
          <a
            className="shared-social-link"
            href={url}
            aria-label={iconOnly ? label : undefined}
            target={url.startsWith('http') ? '_blank' : undefined}
            rel={url.startsWith('http') ? 'noopener noreferrer' : undefined}
          >
            <Icon size={17} aria-hidden="true" />
            {!iconOnly && <span>{label}</span>}
          </a>
        </li>
      ))}
    </ul>
  )
}

export default SocialLinks
