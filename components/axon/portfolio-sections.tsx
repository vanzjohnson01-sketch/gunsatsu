'use client'

import { useEffect, useState, type FormEvent } from 'react'
import {
  ArrowRight,
  Box,
  Check,
  ChevronLeft,
  ChevronRight,
  CloudUpload,
  Copy,
  ExternalLink,
  FileDown,
  FileImage,
  Globe,
  Layers,
  LayoutTemplate,
  Mail,
  Megaphone,
  MessageCircle,
  Palette,
  PenTool,
  QrCode,
  Share2,
  Shirt,
  Star,
  Users,
} from 'lucide-react'

import {
  DESIGN_PRICING_NOTES,
  DESIGN_PRICING_TIERS,
  DESIGN_QUOTE_CHECKLIST,
  DESIGN_SERVICES_LIST,
  FAQ_ITEMS,
  FEATURED_PROJECTS,
  PRICING_TIERS,
  QUOTE_CHECKLIST,
  SERVICE_SELECT_GROUPS,
  SERVICES_LIST,
  type FeaturedProject,
  type ServiceItem,
} from '@/lib/axon/studies'

import { PortfolioProjectArt } from './storyboard-art'

type PortfolioSectionsProps = {
  onScrollToSection: (sectionId: string) => void
  onCutHover?: (cutCode: string) => void
  onCutLeave?: () => void
}

function ServiceIcon({ kind }: { kind: ServiceItem['icon'] }) {
  const props = { size: 18, strokeWidth: 2, 'aria-hidden': true as const }
  switch (kind) {
    case 'globe':
      return <Globe {...props} />
    case 'layers':
      return <Layers {...props} />
    case 'star':
      return <Star {...props} />
    case 'qr':
      return <QrCode {...props} />
    case 'box':
      return <Box {...props} />
    case 'cloud':
      return <CloudUpload {...props} />
    case 'pen':
      return <PenTool {...props} />
    case 'palette':
      return <Palette {...props} />
    case 'megaphone':
      return <Megaphone {...props} />
    case 'layout':
      return <LayoutTemplate {...props} />
    case 'image':
      return <FileImage {...props} />
    case 'shirt':
      return <Shirt {...props} />
    case 'users':
      return <Users {...props} />
  }
}

type FormErrors = {
  fullName?: string
  email?: string
  service?: string
  details?: string
}

export function PortfolioSections({
  onScrollToSection,
  onCutHover,
  onCutLeave,
}: PortfolioSectionsProps) {
  const [activeSlide, setActiveSlide] = useState(0)
  const [slideTransitioning, setSlideTransitioning] = useState(false)
  const [allProjectsOpen, setAllProjectsOpen] = useState(false)

  useEffect(() => {
    if (!allProjectsOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAllProjectsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [allProjectsOpen])

  // Contact form state
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [service, setService] = useState('')
  const [details, setDetails] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null)
  const [submittedSummary, setSubmittedSummary] = useState<string>('')
  const [copied, setCopied] = useState(false)

  const currentProject: FeaturedProject = FEATURED_PROJECTS[activeSlide] || FEATURED_PROJECTS[0]

  const goToSlide = (nextIdx: number) => {
    const normalized =
      ((nextIdx % FEATURED_PROJECTS.length) + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length
    if (normalized === activeSlide) return
    setSlideTransitioning(true)
    window.setTimeout(() => {
      setActiveSlide(normalized)
      setSlideTransitioning(false)
    }, 150)
  }

  const handleJumpToQuote = (preselectedService?: string) => {
    if (preselectedService) {
      setService(preselectedService)
      setErrors((prev) => ({ ...prev, service: undefined }))
    }
    setAllProjectsOpen(false)
    onScrollToSection('contact')
  }

  const handleQuoteSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const nextErrors: FormErrors = {}
    const trimmedName = fullName.trim()
    const trimmedEmail = email.trim()
    const trimmedService = service.trim()
    const trimmedDetails = details.trim()

    if (!trimmedName) {
      nextErrors.fullName = 'Please enter your full name.'
    }
    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!trimmedService) {
      nextErrors.service = 'Please select a service.'
    }
    if (!trimmedDetails || trimmedDetails.length < 8) {
      nextErrors.details = 'Please share a few details about your project.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const subject = `Quote Request — ${trimmedService} (${trimmedName})`
    const bodyText = [
      'Hi Lizandro (Gunsetsu),',
      '',
      `Full Name: ${trimmedName}`,
      `Email Address: ${trimmedEmail}`,
      `Service Needed: ${trimmedService}`,
      '',
      'Project Details:',
      trimmedDetails,
      '',
      '— Sent via Gunsetsu Portfolio',
    ].join('\n')

    const mailtoUrl = `mailto:mamusoglizandro@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`

    setSubmittedMailto(mailtoUrl)
    setSubmittedSummary(bodyText)
    setCopied(false)

    // Trigger pre-filled email client gracefully
    window.location.href = mailtoUrl
  }

  const handleCopySummary = async () => {
    if (!submittedSummary) return
    try {
      await navigator.clipboard.writeText(submittedSummary)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="genga-sections-flow">
      {/* ================================================================
          SECTION 1: PORTFOLIO
         ================================================================ */}
      <section
        id="portfolio"
        className="genga-section"
        aria-labelledby="portfolio-heading"
        onPointerEnter={() => onCutHover?.('SEQ-02_SC-01_PORTFOLIO')}
        onPointerLeave={() => onCutLeave?.()}
      >
        <div className="genga-section-head">
          <div className="genga-section-kicker">[01 / featured works &middot; {currentProject.cutCode}]</div>
          <h2 id="portfolio-heading" className="genga-section-title">
            Portfolio
          </h2>
          <div className="genga-section-rule" aria-hidden="true" />
          <p className="genga-section-subtitle">
            Four featured projects — custom websites, web apps, 3D experiences, and automated
            review tools.
          </p>
        </div>

        <div className="portfolio-showcase-sheet">
          <article
            className={`portfolio-feature-card${slideTransitioning ? ' is-swapping' : ''}`}
            aria-live="polite"
          >
            <div className="portfolio-feature-media">
              {currentProject.liveUrl ? (
                <a
                  href={currentProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="portfolio-media-link"
                  aria-label={`Open ${currentProject.title} live site in a new tab`}
                >
                  <PortfolioProjectArt kind={currentProject.artKind} />
                  <span className="portfolio-live-pill">
                    <span>LIVE</span>
                    <ExternalLink size={11} aria-hidden="true" />
                  </span>
                </a>
              ) : (
                <PortfolioProjectArt kind={currentProject.artKind} />
              )}
              <span className="portfolio-media-badge">
                {String(activeSlide + 1).padStart(2, '0')} / {String(FEATURED_PROJECTS.length).padStart(2, '0')} &middot;{' '}
                {currentProject.cutCode}
              </span>
            </div>

            <div className="portfolio-feature-meta">
              <span className="portfolio-feature-category">{currentProject.category}</span>
              <h3 className="portfolio-feature-title">{currentProject.title}</h3>
              <p className="portfolio-feature-desc">{currentProject.description}</p>
              <div className="portfolio-feature-stack">
                {currentProject.stack.map((tech) => (
                  <span key={tech} className="stack-chip">
                    {tech}
                  </span>
                ))}
              </div>
              {currentProject.liveUrl && (
                <div className="portfolio-feature-actions">
                  <a
                    href={currentProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="connect-btn portfolio-live-btn"
                  >
                    <span>{currentProject.liveLabel || 'View Live Project'}</span>
                    <ExternalLink size={12} className="arrow" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </article>

          <div className="portfolio-carousel-controls" aria-label="Featured project slides">
            <button
              type="button"
              className="carousel-nav-btn"
              aria-label="Previous featured project"
              onClick={() => goToSlide(activeSlide - 1)}
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>

            <div className="carousel-dots" role="tablist" aria-label="Select featured project">
              {FEATURED_PROJECTS.map((project, idx) => {
                const isActive = idx === activeSlide
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show project ${idx + 1}: ${project.title}`}
                    className={`carousel-dot${isActive ? ' is-active' : ''}`}
                    onClick={() => goToSlide(idx)}
                  />
                )
              })}
            </div>

            <button
              type="button"
              className="carousel-nav-btn"
              aria-label="Next featured project"
              onClick={() => goToSlide(activeSlide + 1)}
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="section-cta-wrap">
            <button
              type="button"
              className="genga-btn-primary"
              onClick={() => setAllProjectsOpen(true)}
            >
              <span>View Full Portfolio Projects</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 2: SERVICES
         ================================================================ */}
      <section
        id="services"
        className="genga-section"
        aria-labelledby="services-heading"
        onPointerEnter={() => onCutHover?.('SEQ-03_SC-01_SERVICES')}
        onPointerLeave={() => onCutLeave?.()}
      >
        <div className="genga-section-head">
          <div className="genga-section-kicker">[02 / capabilities &middot; creative design &amp; web]</div>
          <h2 id="services-heading" className="genga-section-title">
            Services
          </h2>
          <div className="genga-section-rule" aria-hidden="true" />
          <p className="genga-section-subtitle">
            Discover creative design solutions tailored to your needs, from brand identity and
            promotional materials to professional layouts that help your business stand out.
          </p>
        </div>

        <div className="services-group-block">
          <div className="genga-subsection-bar">
            <span className="genga-subsection-label">[creative &amp; print design]</span>
            <span className="genga-subsection-count">07 SERVICES</span>
          </div>
          <div className="services-grid">
            {DESIGN_SERVICES_LIST.map((item) => (
              <div key={item.id} className="service-row-card">
                <div className="service-icon-badge" aria-hidden="true">
                  <ServiceIcon kind={item.icon} />
                </div>
                <div className="service-row-copy">
                  <h3 className="service-row-title">{item.title}</h3>
                  <p className="service-row-desc">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="services-group-block">
          <div className="genga-subsection-bar">
            <span className="genga-subsection-label">[web, 3d &amp; automation solutions]</span>
            <span className="genga-subsection-count">06 SERVICES</span>
          </div>
          <p className="genga-subsection-lead">
            Discover custom web and automation solutions tailored to your business, from
            high-converting websites and web apps to automated review systems that help local shops
            grow.
          </p>
          <div className="services-grid">
            {SERVICES_LIST.map((item) => (
              <div key={item.id} className="service-row-card">
                <div className="service-icon-badge" aria-hidden="true">
                  <ServiceIcon kind={item.icon} />
                </div>
                <div className="service-row-copy">
                  <h3 className="service-row-title">{item.title}</h3>
                  <p className="service-row-desc">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 3: PRICING & PROJECT GUIDE (WITH FAQ)
         ================================================================ */}
      <section
        id="pricing"
        className="genga-section"
        aria-labelledby="pricing-heading"
        onPointerEnter={() => onCutHover?.('SEQ-04_SC-01_PRICING')}
        onPointerLeave={() => onCutLeave?.()}
      >
        <div className="genga-section-head">
          <div className="genga-section-kicker">[03 / rate sheet &amp; production guide]</div>
          <h2 id="pricing-heading" className="genga-section-title">
            Pricing &amp; Project Guide
          </h2>
          <div className="genga-section-rule" aria-hidden="true" />
          <p className="genga-section-subtitle">
            Starting prices, what to prepare, and how each project works.
          </p>
        </div>

        <div className="pricing-guide-sheet">
          {/* Creative & Print Design Pricing Table */}
          <div className="pricing-group-block">
            <div className="genga-subsection-bar">
              <span className="genga-subsection-label">[creative &amp; print design rates]</span>
              <span className="genga-subsection-count">USD / PHP</span>
            </div>
            <div className="pricing-table-wrap">
              <table className="pricing-data-table" aria-label="Creative and print design pricing">
                <thead>
                  <tr>
                    <th scope="col">Service</th>
                    <th scope="col" className="is-right">
                      Starting Price
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {DESIGN_PRICING_TIERS.map((tier) => (
                    <tr key={tier.id}>
                      <td className="pricing-name">{tier.name}</td>
                      <td className="pricing-value">
                        <strong className="pricing-main">{tier.priceMain}</strong>
                        {tier.priceSub && <span className="pricing-sub"> {tier.priceSub}</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ul className="pricing-bullet-notes">
              {DESIGN_PRICING_NOTES.map((note) => (
                <li key={note.lead}>
                  <strong>{note.lead}</strong> {note.detail}
                </li>
              ))}
            </ul>
          </div>

          {/* Web, 3D & Review Systems Pricing Table */}
          <div className="pricing-group-block is-separated">
            <div className="genga-subsection-bar">
              <span className="genga-subsection-label">[web, 3d &amp; review kits]</span>
              <span className="genga-subsection-count">USD / PHP</span>
            </div>
            <div className="pricing-table-wrap">
              <table className="pricing-data-table" aria-label="Web and automation pricing">
                <thead>
                  <tr>
                    <th scope="col">Service</th>
                    <th scope="col" className="is-right">
                      Starting Price
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {PRICING_TIERS.map((tier) => (
                    <tr key={tier.id}>
                      <td className="pricing-name">{tier.name}</td>
                      <td className="pricing-value">
                        <strong className="pricing-main">{tier.priceMain}</strong>
                        {tier.priceSub && <span className="pricing-sub"> {tier.priceSub}</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pricing-notes">
              <p>
                The Review &amp; QR Booster Kit ($19 / ₱1,200 one-time) includes an automated
                customer review link and custom QR code setup ready for local shop use. The Local
                Shop Website + Reviews package ($55 / ₱3,500 one-time) pairs a custom business
                website with integrated review links and QR codes.
              </p>
              <p>
                Custom Web Apps / AI Film &amp; Visuals — pricing depends on features, complexity,
                integrations, and project scope.
              </p>
            </div>
          </div>

          {/* Centered CTA */}
          <div className="section-cta-wrap">
            <button
              type="button"
              className="genga-btn-primary"
              onClick={() => handleJumpToQuote()}
            >
              Request a Quote
            </button>
          </div>

          {/* Checklist Block + FAQ Split */}
          <div className="guide-lower-grid">
            <div className="checklist-block">
              <h3 className="guide-subhead">What to Include in Your Message</h3>
              <ul className="checklist-list">
                {DESIGN_QUOTE_CHECKLIST.map((item) => (
                  <li key={item.lead} className="checklist-item">
                    <span className="checklist-check" aria-hidden="true">
                      <Check size={14} strokeWidth={2.6} />
                    </span>
                    <span className="checklist-copy">
                      <strong>{item.lead}</strong> — {item.detail}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="checklist-secondary-wrap">
                <div className="checklist-secondary-label">[for web, 3d &amp; review kits]</div>
                <ul className="checklist-list">
                  {QUOTE_CHECKLIST.map((item) => (
                    <li key={item.lead} className="checklist-item">
                      <span className="checklist-check" aria-hidden="true">
                        <Check size={14} strokeWidth={2.6} />
                      </span>
                      <span className="checklist-copy">
                        <strong>{item.lead}</strong> — {item.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="checklist-footnote">
                <em>
                  Not sure what you need yet? Send your rough idea and I&apos;ll help you scope it.
                </em>
              </p>
            </div>

            <div className="faq-block" aria-label="Frequently asked questions">
              <h3 className="guide-subhead">FAQ</h3>
              {FAQ_ITEMS.map((faq) => (
                <div key={faq.question} className="faq-item">
                  <h4 className="faq-question">{faq.question}</h4>
                  <p className="faq-answer">{faq.answer}</p>
                  {faq.extraNote && <p className="faq-answer-sub">{faq.extraNote}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 4: CONTACT
         ================================================================ */}
      <section
        id="contact"
        className="genga-section genga-section-contact"
        aria-labelledby="contact-heading"
        onPointerEnter={() => onCutHover?.('SEQ-05_SC-01_CONTACT')}
        onPointerLeave={() => onCutLeave?.()}
      >
        <div className="genga-section-head is-centered">
          <div className="genga-section-kicker">[04 / direct inquiry &amp; dispatch]</div>
          <h2 id="contact-heading" className="genga-section-title">
            Contact
          </h2>
          <div className="genga-section-rule is-centered" aria-hidden="true" />
          <p className="genga-section-subtitle">
            Need a custom website, web app, automated review link, or QR code for your shop? Send a
            message and I&apos;ll get back to you.
          </p>
        </div>

        {/* Request a Quote Form Card */}
        <div className="quote-form-card">
          <div className="quote-form-header">
            <h3 className="quote-form-title">Request a Quote</h3>
            <p className="quote-form-subtitle">
              Tell me about your project and I&apos;ll get back to you.
            </p>
          </div>

          <form className="quote-form" onSubmit={handleQuoteSubmit} noValidate>
            <div className="quote-form-row-two">
              <div className="quote-field">
                <label htmlFor="quote-full-name" className="quote-label">
                  Full Name <span className="quote-req" aria-hidden="true">*</span>
                </label>
                <input
                  id="quote-full-name"
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your full name"
                  className={`quote-input${errors.fullName ? ' has-error' : ''}`}
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value)
                    if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }))
                  }}
                />
                {errors.fullName && (
                  <span className="quote-error" role="alert">
                    {errors.fullName}
                  </span>
                )}
              </div>

              <div className="quote-field">
                <label htmlFor="quote-email" className="quote-label">
                  Email Address <span className="quote-req" aria-hidden="true">*</span>
                </label>
                <input
                  id="quote-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={`quote-input${errors.email ? ' has-error' : ''}`}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                  }}
                />
                {errors.email && (
                  <span className="quote-error" role="alert">
                    {errors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="quote-field">
              <label htmlFor="quote-service" className="quote-label">
                Service Needed <span className="quote-req" aria-hidden="true">*</span>
              </label>
              <select
                id="quote-service"
                name="service"
                required
                className={`quote-input quote-select${errors.service ? ' has-error' : ''}`}
                value={service}
                onChange={(e) => {
                  setService(e.target.value)
                  if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }))
                }}
              >
                <option value="">Select a service</option>
                {SERVICE_SELECT_GROUPS.map((group) => (
                  <optgroup key={group.label} label={group.label}>
                    {group.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </optgroup>
                ))}
                <option value="Other / Not Sure Yet">Other / Not Sure Yet</option>
              </select>
              {errors.service && (
                <span className="quote-error" role="alert">
                  {errors.service}
                </span>
              )}
            </div>

            <div className="quote-field">
              <label htmlFor="quote-details" className="quote-label">
                Project Details <span className="quote-req" aria-hidden="true">*</span>
              </label>
              <textarea
                id="quote-details"
                name="details"
                rows={4}
                required
                placeholder="Share your business name, what you need built, and your target timeline..."
                className={`quote-input quote-textarea${errors.details ? ' has-error' : ''}`}
                value={details}
                onChange={(e) => {
                  setDetails(e.target.value)
                  if (errors.details) setErrors((prev) => ({ ...prev, details: undefined }))
                }}
              />
              {errors.details && (
                <span className="quote-error" role="alert">
                  {errors.details}
                </span>
              )}
            </div>

            <button type="submit" className="genga-btn-primary genga-btn-full">
              Send Inquiry
            </button>

            {submittedMailto && (
              <div className="quote-confirmation" role="status" aria-live="polite">
                <p>
                  <strong>Inquiry ready!</strong> Your email draft has been opened with your
                  project details. If your mail app didn&apos;t open automatically, you can launch
                  it below or copy the message.
                </p>
                <div className="quote-confirmation-actions">
                  <a href={submittedMailto} className="connect-btn">
                    <Mail size={13} aria-hidden="true" />
                    <span>Open Email Draft</span>
                  </a>
                  <button type="button" className="connect-btn" onClick={handleCopySummary}>
                    <Copy size={13} aria-hidden="true" />
                    <span>{copied ? 'Copied!' : 'Copy Message'}</span>
                  </button>
                </div>
              </div>
            )}

            <p className="quote-form-note">
              This form sends your message directly. I usually reply within 24 hours. If you
              don&apos;t get a confirmation, email or message me below.
            </p>
          </form>
        </div>

        {/* Direct Contact Cards (3 cards) */}
        <div className="contact-cards-grid">
          <div className="contact-direct-card">
            <div className="contact-card-icon" aria-hidden="true">
              <Mail size={18} strokeWidth={2} />
            </div>
            <span className="contact-card-label">EMAIL</span>
            <span className="contact-card-value">mamusoglizandro@gmail.com</span>
            <a className="contact-card-link" href="mailto:mamusoglizandro@gmail.com">
              <span>Send an email</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>

          <div className="contact-direct-card">
            <div className="contact-card-icon" aria-hidden="true">
              <Share2 size={18} strokeWidth={2} />
            </div>
            <span className="contact-card-label">FACEBOOK</span>
            <span className="contact-card-value">Gunsetsu / Andro Mamusog</span>
            <a
              className="contact-card-link"
              href="https://www.facebook.com/profile.php?id=61597469853568"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Send a message</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>

          <div className="contact-direct-card">
            <div className="contact-card-icon" aria-hidden="true">
              <MessageCircle size={18} strokeWidth={2} />
            </div>
            <span className="contact-card-label">PHONE / WHATSAPP</span>
            <span className="contact-card-value">0995 421 8718</span>
            <a
              className="contact-card-link"
              href="https://wa.me/639954218718"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Send a message</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>

        {/* Footer Action Buttons */}
        <div className="contact-footer-actions">
          <a
            className="genga-btn-primary genga-btn-full"
            href="mailto:mamusoglizandro@gmail.com?subject=Quote%20Request%20-%20Gunsetsu"
          >
            <Mail size={15} aria-hidden="true" />
            <span>Email a Quote Request</span>
          </a>
          <a
            className="genga-btn-secondary genga-btn-full"
            href="/gunsetsu-cv.pdf"
            download="Lizandro-Mamusog-Gunsetsu-CV.pdf"
          >
            <FileDown size={15} aria-hidden="true" />
            <span>Download CV (PDF)</span>
          </a>
        </div>

        {/* Footer Line */}
        <p className="contact-footer-line">
          Based in Davao City, Philippines (GMT+8) &middot; Working remotely with clients worldwide
          &middot; I usually reply within 24 hours.
        </p>
      </section>

      {/* Full Portfolio Storyboard Modal */}
      <div
        className={`modal-backdrop${allProjectsOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="full-portfolio-modal-title"
        aria-hidden={!allProjectsOpen}
        onClick={(e) => {
          if (e.target === e.currentTarget) setAllProjectsOpen(false)
        }}
      >
        {allProjectsOpen && (
          <div className="modal-sheet full-portfolio-modal">
            <div className="modal-head">
              <div>
                <div className="modal-kicker">SEQ-02_ARCHIVE &middot; 04 PROJECTS &middot; GUNSETSU</div>
                <h2 id="full-portfolio-modal-title" className="modal-title">
                  Full Portfolio Projects
                </h2>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close full portfolio"
                onClick={() => setAllProjectsOpen(false)}
              >
                [&times; CLOSE]
              </button>
            </div>

            <div className="full-portfolio-grid">
              {FEATURED_PROJECTS.map((project, idx) => (
                <article key={project.id} className="full-portfolio-item">
                  <div className="full-portfolio-art">
                    <PortfolioProjectArt kind={project.artKind} />
                    <span className="card-cut-tag">0{idx + 1}</span>
                  </div>
                  <div className="full-portfolio-copy">
                    <span className="portfolio-feature-category">{project.category}</span>
                    <h3 className="full-portfolio-title">{project.title}</h3>
                    <p className="full-portfolio-desc">{project.description}</p>
                    <div className="card-tags">
                      {project.stack.map((tag) => (
                        <span key={tag} className="card-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="full-portfolio-actions">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="connect-btn portfolio-live-btn"
                      >
                        <span>{project.liveLabel || 'View Live Project'}</span>
                        <ExternalLink size={12} className="arrow" aria-hidden="true" />
                      </a>
                    )}
                    <button
                      type="button"
                      className="connect-btn full-portfolio-cta"
                      onClick={() => handleJumpToQuote(project.serviceOption)}
                    >
                      <span>Request Similar Project</span>
                      <span className="arrow" aria-hidden="true">
                        -&gt;
                      </span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
