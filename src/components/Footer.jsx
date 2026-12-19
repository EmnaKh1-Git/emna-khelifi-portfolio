import { ArrowUp } from 'lucide-react'
import { portfolio } from '../data/portfolio.js'
import SocialLinks from './SocialLinks.jsx'

function Footer() {
  return (
    <footer className="site-footer page-wrap">
      <p className="footer-copyright">© 2026 {portfolio.name}</p>
      <SocialLinks className="footer-socials" iconOnly />
      <a className="footer-top" href="#home">
        Back to top <ArrowUp size={15} aria-hidden="true" />
      </a>
    </footer>
  )
}

export default Footer
