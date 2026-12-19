import { useEffect, useLayoutEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { portfolio } from '../data/portfolio.js'

const themeStorageKey = 'portfolio-theme'

const navigation = [
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Contact', id: 'contact' },
]

function getStoredTheme() {
  try {
    const storedTheme = window.localStorage.getItem(themeStorageKey)
    return storedTheme === 'light' || storedTheme === 'dark' ? storedTheme : null
  } catch (error) {
    console.error('Could not read the saved color theme preference:', error)
    return null
  }
}

function getSystemTheme() {
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function Navbar() {
  const [activeSection, setActiveSection] = useState('about')
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState(() => getStoredTheme() ?? getSystemTheme())

  useEffect(() => {
    function updateActiveSection() {
      const isAtPageBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2

      if (isAtPageBottom) {
        setActiveSection('contact')
        return
      }

      const activationLine = window.scrollY + window.innerHeight * 0.35
      const activeItem = [...navigation].reverse().find(({ id }) => {
        const section = document.getElementById(id)
        return section && section.offsetTop <= activationLine
      })

      setActiveSection(activeItem?.id ?? 'about')
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined

    function closeOnEscape(event) {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  useEffect(() => {
    const preference = window.matchMedia('(prefers-color-scheme: light)')
    const followSystemPreference = (event) => {
      if (getStoredTheme() === null) {
        setTheme(event.matches ? 'light' : 'dark')
      }
    }

    preference.addEventListener('change', followSystemPreference)
    return () => preference.removeEventListener('change', followSystemPreference)
  }, [])

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      theme === 'dark' ? '#0b0d12' : '#f7f8fc',
    )
  }, [theme])

  function closeMenu() {
    setMenuOpen(false)
  }

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)

    try {
      window.localStorage.setItem(themeStorageKey, nextTheme)
    } catch (error) {
      console.error('Could not save the color theme preference:', error)
    }
  }

  return (
    <header className="portfolio-nav">
      <div className="portfolio-nav-inner page-wrap">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label={`${portfolio.name} home`}>
          {portfolio.name}<span className="wordmark-dot">.</span>
        </a>
        <div className="portfolio-nav-actions">
          <nav
            className={`portfolio-nav-links${menuOpen ? ' is-open' : ''}`}
            id="primary-navigation"
            aria-label="Main navigation"
          >
            {navigation.map(({ label, id }) => (
              <a
                className={activeSection === id ? 'is-active' : ''}
                href={`#${id}`}
                key={id}
                aria-current={activeSection === id ? 'location' : undefined}
                onClick={closeMenu}
              >
                {label}
              </a>
            ))}
          </nav>
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
