import { useEffect, useRef, useState } from 'react'
import { Mail, MapPin, Send } from 'lucide-react'
import emailjs from '@emailjs/browser'
import { portfolio } from '../data/portfolio.js'
import SocialLinks from '../components/SocialLinks.jsx'

const initialFields = { name: '', email: '', message: '' }
const emailJsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
}

function ContactSection() {
  const [fields, setFields] = useState(initialFields)
  const [honeypot, setHoneypot] = useState('')
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isCooldown, setIsCooldown] = useState(false)
  const [status, setStatus] = useState({ type: 'idle', message: '' })
  const formRef = useRef(null)
  const cooldownTimeoutRef = useRef(null)

  useEffect(() => () => {
    if (cooldownTimeoutRef.current) {
      clearTimeout(cooldownTimeoutRef.current)
    }
  }, [])

  function validate() {
    const nextErrors = {}
    const name = fields.name.trim()
    const email = fields.email.trim()
    const message = fields.message.trim()

    if (!name) {
      nextErrors.name = 'Please enter your name.'
    }

    if (!email) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (!message) {
      nextErrors.message = 'Please enter a message.'
    } else if (fields.message.length > 1000) {
      nextErrors.message = 'Your message must be no more than 1000 characters.'
    } else if (message.length < 10) {
      nextErrors.message = 'Your message must be at least 10 characters.'
    }

    setErrors(nextErrors)
    return nextErrors
  }

  function handleChange(event) {
    const { name, value } = event.target
    setFields((currentFields) => ({ ...currentFields, [name]: value }))
    setErrors((currentErrors) => ({ ...currentErrors, [name]: '' }))
    setStatus((currentStatus) => (
      isCooldown && currentStatus.type === 'success'
        ? currentStatus
        : { type: 'idle', message: '' }
    ))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (isSubmitting || isCooldown) {
      return
    }

    if (honeypot) {
      completeSubmission()
      return
    }

    const nextErrors = validate()

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalidField = Object.keys(nextErrors)[0]
      formRef.current?.elements.namedItem(firstInvalidField)?.focus()
      return
    }

    if (!emailJsConfig.serviceId || !emailJsConfig.templateId || !emailJsConfig.publicKey) {
      console.error(
        'EmailJS contact form is not configured. Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY.',
      )
      setStatus({
        type: 'error',
        message: 'The contact form is not configured yet. Please email me directly.',
      })
      return
    }

    setIsSubmitting(true)
    setStatus({ type: 'sending', message: 'Sending your message…' })

    try {
      await emailjs.send(
        emailJsConfig.serviceId,
        emailJsConfig.templateId,
        {
          from_name: fields.name.trim(),
          from_email: fields.email.trim(),
          message: fields.message.trim(),
        },
        emailJsConfig.publicKey,
      )

      completeSubmission()
    } catch (error) {
      console.error('EmailJS contact form submission failed:', error)
      setStatus({
        type: 'error',
        message: 'We could not send your message. Please try again or email me directly.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  function completeSubmission() {
    setFields(initialFields)
    setHoneypot('')
    setErrors({})
    setStatus({ type: 'success', message: 'Thanks for reaching out. Your message has been sent.' })
    setIsCooldown(true)
    cooldownTimeoutRef.current = setTimeout(() => {
      setIsCooldown(false)
      cooldownTimeoutRef.current = null
    }, 30000)
  }

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="contact-layout page-wrap">
        <div className="contact-copy">
          <p className="section-kicker">
            <span><span className="section-number">05.</span>{' '}Get in touch</span>
          </p>
          <h2 id="contact-heading">Let’s make something meaningful.</h2>
          <div className="contact-details">
            {portfolio.email && (
              <div className="contact-detail">
                <span className="contact-detail-icon"><Mail size={17} aria-hidden="true" /></span>
                <div>
                  <span className="contact-detail-label">Email</span>
                  <a href={`mailto:${portfolio.email}`}>{portfolio.email}</a>
                </div>
              </div>
            )}
            {portfolio.contactLocation && (
              <div className="contact-detail">
                <span className="contact-detail-icon"><MapPin size={17} aria-hidden="true" /></span>
                <div>
                  <span className="contact-detail-label">Location</span>
                  <span>{portfolio.contactLocation}</span>
                </div>
              </div>
            )}
          </div>
          <SocialLinks className="contact-socials" />
        </div>

        <form className="contact-form" ref={formRef} onSubmit={handleSubmit} noValidate>
          <input
            className="contact-honeypot"
            type="text"
            name="website"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
            tabIndex="-1"
            autoComplete="off"
            aria-hidden="true"
          />
          <div className="form-field">
            <label htmlFor="contact-name">Name</label>
            <input
              autoComplete="name"
              id="contact-name"
              name="name"
              type="text"
              value={fields.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              disabled={isSubmitting}
            />
            {errors.name && <p className="form-error" id="contact-name-error">{errors.name}</p>}
          </div>
          <div className="form-field">
            <label htmlFor="contact-email">Email</label>
            <input
              autoComplete="email"
              id="contact-email"
              name="email"
              type="email"
              value={fields.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              disabled={isSubmitting}
            />
            {errors.email && <p className="form-error" id="contact-email-error">{errors.email}</p>}
          </div>
          <div className="form-field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows="5"
              value={fields.message}
              onChange={handleChange}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              disabled={isSubmitting}
            />
            {errors.message && <p className="form-error" id="contact-message-error">{errors.message}</p>}
          </div>
          <button className="button button-primary contact-submit" type="submit" disabled={isSubmitting || isCooldown}>
            {isSubmitting ? 'Sending…' : 'Send message'}
            {isSubmitting
              ? <span className="contact-spinner" aria-hidden="true" />
              : !isCooldown && <Send size={15} aria-hidden="true" />}
          </button>
          <p className={`form-status is-${status.type}`} role="status" aria-live="polite">
            {status.message}
          </p>
        </form>
      </div>
    </section>
  )
}

export default ContactSection
