import React, {useEffect, useRef, useState} from 'react'
import './App.css'

const SITE_TITLE = 'Vaibhav Sojitra — Professional Photographer'

const PUBLIC_URL = process.env.PUBLIC_URL || ''

/**
 * Hero: photographer.jpg. About: video `public/videos/about.mp4` + optional still `about.jpg`/`.webp` for poster / reduced motion.
 */
const MY_PHOTO = `${PUBLIC_URL}/images/photographer.jpg`
const ABOUT_PHOTO = `${PUBLIC_URL}/images/about.jpg`
const ABOUT_VIDEO = `${PUBLIC_URL}/videos/about.mp4`
const MY_IMAGES = {
  hero: MY_PHOTO,
  about: ABOUT_PHOTO,
}

/** Hero showreel — `public/videos/hero.mov`. Add `hero.mp4` (H.264) for Chrome/Windows if MOV does not play. */
const HERO_VIDEO_MOV = `${PUBLIC_URL}/videos/hero.mov`
const HERO_VIDEO_MP4 = `${PUBLIC_URL}/videos/hero.mp4`

const PHOTO_FALLBACK = {
  hero: 'https://picsum.photos/id/1040/1000/600',
  about:
    'https://images.unsplash.com/photo-1495567720989-cebdbdd97913?auto=format&fit=crop&w=1000&q=80',
}

/** Contact — one place to edit */
const CONTACT = {
  email: 'vaibhavsojitra0410@gmail.com',
  phoneDisplay: '+91 84697 93302',
  phoneE164: '+918469793302',
  whatsappDigits: '918469793302',
}

/**
 * Social profiles — update URLs if yours differ.
 * WhatsApp share image: add `public/images/social-preview.jpg` (~1200×630, compressed).
 */
const SOCIAL = {
  instagram: 'https://www.instagram.com/vaibhav_sojitra0410/',
}

/**
 * Projects — video clips in `public/videos/projects/01.mov` … `06.mov`.
 * `image` = still poster when video fails, reduced motion, or before load.
 */
const PROJECTS = [
  {
    slug: 'wedding-heritage-2025',
    title: 'Wedding — Heritage courtyard',
    year: '2025',
    description:
      'Full-day coverage: haldi, ceremony, and reception with candid and portrait sets at a heritage venue.',
    video: `${PUBLIC_URL}/videos/projects/01.mov`,
    image: `${PUBLIC_URL}/images/projects/01.jpg`,
  },
  {
    slug: 'brand-cafe-2024',
    title: 'Brand — Café editorial',
    year: '2024',
    description:
      'Lifestyle and product shots for a specialty café: interiors, menu highlights, and team portraits.',
    video: `${PUBLIC_URL}/videos/projects/02.mov`,
    image: `${PUBLIC_URL}/images/projects/02.jpg`,
  },
  {
    slug: 'model-portfolio-2025',
    title: 'Model — Portfolio refresh',
    year: '2025',
    description:
      'Editorial-style portfolio session with studio and natural light looks for casting and agency use.',
    video: `${PUBLIC_URL}/videos/projects/03.mov`,
    image: `${PUBLIC_URL}/images/projects/03.jpg`,
  },
  {
    slug: 'engagement-sunset-2024',
    title: 'Engagement — Sunset lake',
    year: '2024',
    description:
      'Outdoor engagement story: golden-hour portraits and relaxed candid moments by the water.',
    video: `${PUBLIC_URL}/videos/projects/04.mov`,
    image: `${PUBLIC_URL}/images/projects/04.jpg`,
  },
  {
    slug: 'baby-shower-2025',
    title: 'Baby shower — Family celebration',
    year: '2025',
    description:
      'Documentary-style coverage of décor, rituals, and family groups in a warm indoor setting.',
    video: `${PUBLIC_URL}/videos/projects/05.mov`,
    image: `${PUBLIC_URL}/images/projects/05.jpg`,
  },
  {
    slug: 'corporate-annual-2024',
    title: 'Corporate — Annual day',
    year: '2024',
    description:
      'Event photography for awards, stage performances, and team photos for annual report use.',
    video: `${PUBLIC_URL}/videos/projects/06.mov`,
    image: `${PUBLIC_URL}/images/projects/06.jpg`,
  },
]

export default function PhotographerPortfolio() {
  const [activeProject, setActiveProject] = useState(null)
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [phoneCopyHint, setPhoneCopyHint] = useState('')
  const [reduceMotion, setReduceMotion] = useState(false)
  const heroVideoRef = useRef(null)
  const aboutVideoRef = useRef(null)
  const [aboutVideoFailed, setAboutVideoFailed] = useState(false)
  const [projectThumbVideoFailed, setProjectThumbVideoFailed] = useState({})
  const [modalShowImageFallback, setModalShowImageFallback] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)')
    function applyBodyLock() {
      if (mq.matches && mobileMenuOpen) {
        document.body.style.overflow = 'hidden'
      } else {
        document.body.style.overflow = ''
      }
    }
    applyBodyLock()
    mq.addEventListener('change', applyBodyLock)
    return () => {
      mq.removeEventListener('change', applyBodyLock)
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 769px)')
    function closeIfDesktop() {
      if (mq.matches) setMobileMenuOpen(false)
    }
    mq.addEventListener('change', closeIfDesktop)
    closeIfDesktop()
    return () => mq.removeEventListener('change', closeIfDesktop)
  }, [])

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    document.title = SITE_TITLE
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    function update() {
      setReduceMotion(mq.matches)
    }
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const el = heroVideoRef.current
    if (!el || reduceMotion) return
    el.muted = true
    el.defaultMuted = true
    function tryPlay() {
      el.play().catch(() => {})
    }
    tryPlay()
    el.addEventListener('canplay', tryPlay, {once: true})
    return () => el.removeEventListener('canplay', tryPlay)
  }, [reduceMotion])

  useEffect(() => {
    const el = aboutVideoRef.current
    if (!el || reduceMotion || aboutVideoFailed) return
    el.muted = true
    el.defaultMuted = true
    function tryPlay() {
      el.play().catch(() => {})
    }
    tryPlay()
    el.addEventListener('canplay', tryPlay, {once: true})
    return () => el.removeEventListener('canplay', tryPlay)
  }, [reduceMotion, aboutVideoFailed])

  useEffect(() => {
    setModalShowImageFallback(false)
  }, [activeProject])

  function openProject(project) {
    setActiveProject(project)
  }

  async function copyPhoneNumber() {
    const text = CONTACT.phoneE164.replace(/\s/g, '')
    try {
      await navigator.clipboard.writeText(text)
      setPhoneCopyHint('Number copied')
    } catch {
      setPhoneCopyHint('Copy manually from below')
    }
    window.setTimeout(() => setPhoneCopyHint(''), 2500)
  }

  function closeModal() {
    setActiveProject(null)
  }

  function handleFormChange(e) {
    const {name, value} = e.target
    setContactForm(prev => ({...prev, [name]: value}))
  }

  function handleFormSubmit(e) {
    e.preventDefault()
    const whatsappMessage = `Booking Request from ${contactForm.name}\nEmail: ${contactForm.email}\n\nMessage:\n${contactForm.message}`
    const whatsappLink = `https://wa.me/${CONTACT.whatsappDigits}?text=${encodeURIComponent(whatsappMessage)}`
    window.location.assign(whatsappLink)
    setContactForm({name: '', email: '', message: ''})
  }

  return (
    <div className="portfolio-root">
      {mobileMenuOpen && (
        <button
          type="button"
          className="mobile-nav-backdrop"
          aria-label="Close menu"
          tabIndex={-1}
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      <header
        className={`portfolio-header${mobileMenuOpen ? ' is-menu-open' : ''}`}
      >
        <div className="header-bar">
          <div className="header-left">
            <div className="brand-wrap">
              <h1>Vaibhav Sojitra</h1>
              <p>Professional Photographer</p>
            </div>
            <div className="service-tags">
              <span>Model</span>
              <span>Wedding</span>
              <span>Brand</span>
              <span>Baby Shower</span>
              <span>Engagement</span>
            </div>
          </div>
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-expanded={mobileMenuOpen}
            aria-controls="portfolio-nav"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileMenuOpen(open => !open)}
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
          <nav
            id="portfolio-nav"
            className={`portfolio-nav ${mobileMenuOpen ? 'open' : ''}`}
          >
            <a href="#hero" onClick={() => setMobileMenuOpen(false)}>
              Home
            </a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)}>
              About
            </a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)}>
              Services
            </a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)}>
              Pricing
            </a>
            <a href="#projects" onClick={() => setMobileMenuOpen(false)}>
              Projects
            </a>
            <button
              type="button"
              className="cta-pill"
              onClick={() => {
                setMobileMenuOpen(false)
                window.location.assign(`tel:${CONTACT.phoneE164}`)
              }}
            >
              Call Now
            </button>
          </nav>
        </div>
      </header>

      <main className="portfolio-main">
        <section id="hero" className="portfolio-hero">
          <div className="hero-left">
            <h2>Portfolio</h2>
            <p>
              Capturing timeless moments through creative photography and
              minimal design aesthetics.
            </p>
          </div>
          <div className="hero-right">
            <div className="image-frame" />
            <video
              ref={heroVideoRef}
              className="hero-media"
              autoPlay={!reduceMotion}
              muted
              loop
              playsInline
              controls={reduceMotion}
              preload="auto"
              poster={MY_IMAGES.hero}
              aria-label="Photography showreel"
            >
              <source src={HERO_VIDEO_MP4} type="video/mp4" />
              <source src={HERO_VIDEO_MOV} />
            </video>
          </div>
        </section>

        <section id="about" className="portfolio-about">
          <div className="about-image-wrapper">
            <div className="image-frame" />
            {reduceMotion || aboutVideoFailed ? (
              <img
                className="about-media"
                src={MY_IMAGES.about}
                alt="Vaibhav Sojitra, professional photographer"
                loading="lazy"
                decoding="async"
                onError={e => {
                  e.currentTarget.onerror = null
                  e.currentTarget.src = PHOTO_FALLBACK.about
                }}
              />
            ) : (
              <video
                ref={aboutVideoRef}
                className="about-media"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster={MY_IMAGES.about}
                aria-label="Vaibhav Sojitra, professional photographer"
                onError={() => setAboutVideoFailed(true)}
              >
                <source src={ABOUT_VIDEO} type="video/mp4" />
              </video>
            )}
          </div>
          <div>
            <h3>About Me</h3>
            <p>
              Hello, I'm Vaibhav Sojitra, a professional photographer with over
              8 years of experience in capturing life's most precious moments.
              My passion is blending creativity with minimalism to deliver
              impactful, timeless visuals.
            </p>
            <p style={{marginTop: '12px'}}>
              With expertise in model photography, weddings, brand shoots, and
              special events, I've worked with 200+ satisfied clients. Every
              project is approached with meticulous attention to detail and an
              artistic eye.
            </p>
          </div>
        </section>

        <section id="credentials" className="portfolio-credentials">
          <h3>Experience & Credentials</h3>
          <div className="credentials-grid">
            <div className="credential-item">
              <h4>12+ Years</h4>
              <p>Professional Photography Experience</p>
            </div>
            <div className="credential-item">
              <h4>200+</h4>
              <p>Happy Clients Served</p>
            </div>
            <div className="credential-item">
              <h4>1000+</h4>
              <p>Successful Projects Completed</p>
            </div>
            <div className="credential-item">
              <h4>5⭐</h4>
              <p>Average Client Rating</p>
            </div>
          </div>
        </section>

        <section id="services" className="portfolio-services">
          <h3>Professional Services</h3>
          <p>
            Clients trust me to deliver quality work at first glance. Let’s work
            together:
          </p>
          <div className="services-grid">
            <div className="service-card">
              <h4>Model Photography</h4>
              <p>
                Editorial & commercial modeling sessions with expressive
                lighting.
              </p>
            </div>
            <div className="service-card">
              <h4>Wedding Photography</h4>
              <p>
                Complete wedding coverage with candid and cinematic portraits.
              </p>
            </div>
            <div className="service-card">
              <h4>Brand Photography</h4>
              <p>
                Professional visual brand identity for websites, ads, and
                lookbooks.
              </p>
            </div>
            <div className="service-card">
              <h4>Baby Shower</h4>
              <p>
                Heartfelt newborn and baby shower moments documented
                beautifully.
              </p>
            </div>
            <div className="service-card">
              <h4>Engagement Shoots</h4>
              <p>
                Romantic engagement sessions tailored to your personal story.
              </p>
            </div>
          </div>
          <button
            className="cta-button"
            onClick={() => window.location.assign(`tel:${CONTACT.phoneE164}`)}
          >
            Book Now
          </button>
        </section>

        <section id="pricing" className="portfolio-pricing">
          <h3>Pricing & Packages</h3>
          <p>Transparent, competitive pricing for all your photography needs</p>
          <div className="pricing-grid">
            <div className="pricing-card">
              <span className="pricing-badge">Popular</span>
              <h4>Starter</h4>
              <div className="pricing-amount">₹15,000</div>
              <p className="pricing-duration">4 Hours Session</p>
              <ul className="pricing-features">
                <li>✓ 100+ Edited Photos</li>
                <li>✓ Single Location</li>
                <li>✓ Digital Gallery</li>
                <li>✓ 2 Hours Editing</li>
              </ul>
              <button
                className="pricing-btn"
                onClick={() =>
                  window.location.assign(`tel:${CONTACT.phoneE164}`)
                }
              >
                Book Now
              </button>
            </div>
            <div className="pricing-card">
              <span className="pricing-badge">Best Value</span>
              <h4>Professional</h4>
              <div className="pricing-amount">₹30,000</div>
              <p className="pricing-duration">8 Hours Session</p>
              <ul className="pricing-features">
                <li>✓ 250+ Edited Photos</li>
                <li>✓ Multiple Locations</li>
                <li>✓ Premium Digital Gallery</li>
                <li>✓ 6 Hours Editing</li>
                <li>✓ Drone Shots (if available)</li>
              </ul>
              <button
                className="pricing-btn"
                onClick={() =>
                  window.location.assign(`tel:${CONTACT.phoneE164}`)
                }
              >
                Book Now
              </button>
            </div>
            {/* <div className="pricing-card featured">
            <span className="pricing-badge featured">Best Value</span>
            <h4>Professional</h4>
            <div className="pricing-amount">₹30,000</div>
            <p className="pricing-duration">8 Hours Session</p>
            <ul className="pricing-features">
              <li>✓ 250+ Edited Photos</li>
              <li>✓ Multiple Locations</li>
              <li>✓ Premium Digital Gallery</li>
              <li>✓ 6 Hours Editing</li>
              <li>✓ Drone Shots (if available)</li>
            </ul>
            <button
              className="pricing-btn featured"
              onClick={() => window.location.assign(`tel:${CONTACT.phoneE164}`)}
            >
              Book Now
            </button>
          </div> */}

            <div className="pricing-card">
              <span className="pricing-badge">Premium</span>
              <h4>Premium Plus</h4>
              <div className="pricing-amount">₹60,000+</div>
              <p className="pricing-duration">Full Day/Multi-Day</p>
              <ul className="pricing-features">
                <li>✓ 500+ Edited Photos</li>
                <li>✓ Unlimited Locations</li>
                <li>✓ Video Editing 30 sec</li>
                <li>✓ Custom Albums & Prints</li>
                <li>✓ Drone + Cinematic Shots</li>
              </ul>
              <button
                className="pricing-btn"
                onClick={() =>
                  window.location.assign(`tel:${CONTACT.phoneE164}`)
                }
              >
                Inquire
              </button>
            </div>
          </div>
        </section>

        <section id="projects" className="portfolio-projects">
          <h3>Projects</h3>
          <div className="project-grid">
            {PROJECTS.map(project => (
              <article
                className="project-item"
                key={project.slug}
                onClick={() => openProject(project)}
                style={{cursor: 'pointer'}}
              >
                {reduceMotion || projectThumbVideoFailed[project.slug] ? (
                  <img
                    className="project-item-media"
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <video
                    className="project-item-media"
                    src={project.video}
                    muted
                    loop
                    playsInline
                    autoPlay
                    preload="metadata"
                    poster={project.image}
                    aria-label={project.title}
                    onError={() =>
                      setProjectThumbVideoFailed(prev => ({
                        ...prev,
                        [project.slug]: true,
                      }))
                    }
                  />
                )}
                <div className="project-meta">
                  <strong>{project.title}</strong>
                  <span>{project.year}</span>
                </div>
                <div className="project-dot" />
              </article>
            ))}
          </div>
        </section>

        <section id="testimonials" className="portfolio-testimonials">
          <h3>Client Testimonials</h3>
          <p>Stories from happy clients who trusted me with their memories</p>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-stars">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">
                "Vaibhav captured our wedding day perfectly! His attention to
                detail and creative vision exceeded all expectations. Highly
                recommend!"
              </p>
              <p className="testimonial-author">
                - Priya & Arjun (Wedding 2025)
              </p>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-stars">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">
                "Professional, talented, and a joy to work with. The brand
                photoshoot results transformed our business visuals completely!"
              </p>
              <p className="testimonial-author">- Sarah Smith (Brand Shoot)</p>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-stars">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">
                "Our engagement photos are absolutely stunning. Vaibhav made us
                feel comfortable and captured genuine moments beautifully."
              </p>
              <p className="testimonial-author">
                - Raj & Neha (Engagement Shoot)
              </p>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-stars">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">
                "As a model, I've worked with many photographers. Vaibhav's eye
                for composition and lighting is exceptional. Very professional!"
              </p>
              <p className="testimonial-author">
                - Aliza Khan (Model Portfolio)
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="portfolio-contact">
          <h3>Let's Connect</h3>
          <p>
            Planning a shoot or event? Reach out and we can talk through your
            ideas, timing, and what you need.
          </p>
          <div className="contact-quick-actions">
            <a
              className="contact-action-btn"
              href={`mailto:${CONTACT.email}?subject=Photography%20inquiry`}
            >
              Email
            </a>
            <a
              className="contact-action-btn"
              href={`https://wa.me/${CONTACT.whatsappDigits}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <a className="contact-action-btn" href={`tel:${CONTACT.phoneE164}`}>
              Call
            </a>
            <button
              type="button"
              className="contact-action-btn contact-action-btn--ghost"
              onClick={copyPhoneNumber}
            >
              {phoneCopyHint || 'Copy number'}
            </button>
          </div>
          <form className="contact-form" onSubmit={handleFormSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={contactForm.name}
              onChange={handleFormChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={contactForm.email}
              onChange={handleFormChange}
              required
            />
            <textarea
              name="message"
              placeholder="Project Details & Requirements"
              rows="5"
              value={contactForm.message}
              onChange={handleFormChange}
              required
            ></textarea>
            <button type="submit" className="submit-btn">
              Send Inquiry
            </button>
          </form>
        </section>

        <footer className="portfolio-footer">
          <div className="footer-content">
            <div className="footer-section">
              <h4>Vaibhav Sojitra</h4>
              <p>Professional Photographer</p>
            </div>
            <div className="footer-section">
              <h5>Quick Links</h5>
              <a href="#hero">Home</a>
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#pricing">Pricing</a>
              <a href="#projects">Portfolio</a>
            </div>
            <div className="footer-section footer-section--contact">
              <h5>Contact</h5>
              <div className="footer-contact-rows">
                <a
                  className="footer-contact-row"
                  href={`mailto:${CONTACT.email}`}
                >
                  <span className="footer-contact-icon" aria-hidden="true">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </span>
                  <span className="footer-contact-label">{CONTACT.email}</span>
                </a>
                <a
                  className="footer-contact-row"
                  href={`tel:${CONTACT.phoneE164}`}
                >
                  <span className="footer-contact-icon" aria-hidden="true">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </span>
                  <span className="footer-contact-label">
                    {CONTACT.phoneDisplay}
                  </span>
                </a>
              </div>
            </div>
            <div className="footer-section">
              <h5>Follow Me</h5>
              <div className="social-links">
                <a
                  href={SOCIAL.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
                {/* <a
                href={SOCIAL.behance}
                target="_blank"
                rel="noopener noreferrer"
              >
                Behance
              </a>
              <a
                href={SOCIAL.facebook}
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook
              </a> */}
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p className="copyright">
              © 2026 Vaibhav Sojitra Photography. All rights reserved.
            </p>
          </div>
        </footer>
      </main>

      {activeProject && (
        <div className="project-modal" onClick={closeModal}>
          <div
            className="project-modal-content"
            onClick={e => e.stopPropagation()}
          >
            <button className="modal-close" onClick={closeModal}>
              ×
            </button>
            <h4>{activeProject.title}</h4>
            <p>{activeProject.year}</p>
            {modalShowImageFallback || reduceMotion ? (
              <img
                className="project-modal-media"
                src={activeProject.image}
                alt={activeProject.title}
                decoding="async"
              />
            ) : (
              <video
                className="project-modal-media"
                src={activeProject.video}
                controls
                playsInline
                muted
                autoPlay
                poster={activeProject.image}
                aria-label={activeProject.title}
                onError={() => setModalShowImageFallback(true)}
              />
            )}
            <p>{activeProject.description}</p>
          </div>
        </div>
      )}
    </div>
  )
}
