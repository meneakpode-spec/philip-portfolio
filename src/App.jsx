
import { useEffect, useState } from 'react'
import './App.css'

const fullName = 'Akpode Tuoyo Philip'

const roles = [
  'Frontend Developer',
  'UI/UX expert',
  'Web Designer',
  'Aspiring Full-Stack Developer',
]

const projects = [
  {
    number: '01',
    name: 'GOLIM Attendance System',
    category: 'Web Application',
    description:
      'A church workers attendance management system with worker registration, department management, and location-based attendance verification.',
    technologies: ['React', 'Flask', 'Python', 'SQLite'],
    style: 'golim',
    status: 'Deployed',
    liveUrl: 'https://golim-attendance-system-2027.vercel.app/',
    githubUrl: 'https://github.com/meneakpode-spec/golim-attendance-system-2026',
  },
  {
    number: '02',
    name: 'RESELLA',
    category: 'E-commerce Platform',
    description:
      'An e-commerce interface concept designed to help users explore products and experience a clean, modern online shopping flow.',
    technologies: ['React', 'JavaScript', 'CSS', 'Vite'],
    style: 'resella',
    status: 'Deployed',
    liveUrl: 'https://resella-9vke.vercel.app/',
    githubUrl: '',
  },
  {
    number: '03',
    name: 'Fire & Fork',
    category: 'Restaurant Website',
    description:
      'A restaurant website concept created to showcase food, communicate a brand identity, and give customers a modern browsing experience.',
    technologies: ['React', 'JavaScript', 'CSS', 'Vite'],
    style: 'fire',
    status: 'Project showcase',
    liveUrl: '',
    githubUrl: 'https://github.com/meneakpode-spec/fire-and-fork',
  },
  {
    number: '04',
    name: 'Maison Form',
    category: 'Brand Website',
    description:
      'A modern website project focused on visual presentation, elegant layouts, and a refined user experience.',
    technologies: ['React', 'JavaScript', 'CSS', 'Vite'],
    style: 'maison',
    status: 'Deployed',
    liveUrl: 'https://maison-form-wine.vercel.app/',
    githubUrl: '',
  },
  {
    number: '05',
    name: 'ANNIE FOODSTORE',
    category: 'E-commerce Project',
    description:
      'A grocery store web project planned around product browsing, quantity selection, WhatsApp ordering, and sales recording.',
    technologies: ['React', 'JavaScript', 'CSS', 'Vite'],
    style: 'annie',
    status: 'In development',
    liveUrl: '',
    githubUrl: '',
  },
]

const skills = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'React',
  'Python',
  'Flask',
  'Figma',
  'Git & GitHub',
  'Responsive Design',
  'UI/UX Design',
]

function App() {
  const [displayedName, setDisplayedName] = useState('')
  const [nameComplete, setNameComplete] = useState(false)
  const [roleIndex, setRoleIndex] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  // Type the name once when the page loads.
  useEffect(() => {
    let index = 0

    const typingInterval = window.setInterval(() => {
      index += 1
      setDisplayedName(fullName.slice(0, index))

      if (index >= fullName.length) {
        window.clearInterval(typingInterval)
        setNameComplete(true)
      }
    }, 85)

    return () => window.clearInterval(typingInterval)
  }, [])

  // Rotate professional titles after the name has finished typing.
  useEffect(() => {
    if (!nameComplete) return

    const roleInterval = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length)
    }, 2400)

    return () => window.clearInterval(roleInterval)
  }, [nameComplete])

  const closeMenu = () => setMenuOpen(false)

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
    })
    closeMenu()
  }

  return (
    <div className="portfolio">
      <nav className="navbar">
        <div className="nav-container">
          <a
            href="#home"
            className="logo"
            onClick={closeMenu}
            aria-label="Philip Dev home"
          >
            Philip<span>Dev.</span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? '✕' : '☰'}
          </button>

          <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
            {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
              <button
                className="nav-link"
                type="button"
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
              >
                {item}
              </button>
            ))}
            <button
              className="nav-cta"
              type="button"
              onClick={() => scrollToSection('contact')}
            >
              Let's Talk <span>↗</span>
            </button>
          </div>
        </div>
      </nav>

      <main>
        <section className="hero section-container" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="availability-dot" />
              Available for opportunities
            </div>

            <p className="hero-intro">HELLO, I'M</p>

            <h1 className="hero-name">
              {displayedName}
              <span className={`typing-cursor ${nameComplete ? 'finished' : ''}`}>
                |
              </span>
            </h1>

            <h2 className="hero-role" key={roleIndex}>
              {roles[roleIndex]}
              <span className="role-period">.</span>
            </h2>

            <p className="hero-description">
              I build modern, responsive and user-friendly digital experiences.
              I am a Software Engineering student passionate about turning ideas
              into functional websites and applications.
            </p>

            <div className="hero-actions">
              <button
                className="button button-primary"
                type="button"
                onClick={() => scrollToSection('projects')}
              >
                Explore My Work <span>↗</span>
              </button>

              <button
                className="button button-outline"
                type="button"
                onClick={() => scrollToSection('contact')}
              >
                Contact Me
              </button>
            </div>

            <div className="hero-socials">
              <a
                href="https://github.com/meneakpode-spec"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
              <span className="social-divider">/</span>
              <a href="mailto:meneakpode@gmail.com">Email ↗</a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow" />
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />

            <div className="profile-frame">
              <div className="profile-top-label">phil_dev0</div>
              <img
                src="/WIN_20260808_10_12_12_Pro.jpg"
                alt="Portrait of Philip"
                className="profile-image"
              />
              <div className="profile-bottom-label">
                <span>DESIGN.</span>
                <span>DEVELOP.</span>
                <span>CREATE.</span>
              </div>
            </div>

            <div className="floating-card floating-card-top">
              <span className="floating-card-icon">✳</span>
              <div>
                <strong>Creative</strong>
                <small>Problem solver</small>
              </div>
            </div>

            <div className="floating-card floating-card-bottom">
              <span className="code-symbol">{'{ }'}</span>
              <div>
                <strong>Building</strong>
                <small>One project at a time</small>
              </div>
            </div>
          </div>

          <div className="hero-scroll">
            <span className="scroll-line" />
            SCROLL TO EXPLORE
          </div>
        </section>

        <section className="about section-container" id="about">
          <div className="section-heading">
            <p className="section-eyebrow">ABOUT ME</p>
            <h2>
              Turning ideas into <span>digital experiences.</span>
            </h2>
          </div>

          <div className="about-grid">
            <div className="about-main">
              <p className="about-lead">
                I am a Software Engineering student at the University of Cross
                River State, passionate about web development, technology, and
                creative problem-solving.
              </p>

              <p className="about-copy">
                My focus is building websites and applications that look
                professional, work smoothly, and solve real problems. I enjoy
                learning new technologies, improving my skills, and bringing
                ideas to life through code.
              </p>

              <p className="about-copy">
                I am continuously developing my skills in frontend development
                while working towards becoming a full-stack developer.
              </p>
            </div>

            <div className="about-details">
              <div className="detail-item">
                <span className="detail-number">01</span>
                <div>
                  <strong>Education</strong>
                  <p>Software Engineering</p>
                  <small>University of Cross River State</small>
                </div>
              </div>

              <div className="detail-item">
                <span className="detail-number">02</span>
                <div>
                  <strong>Focus</strong>
                  <p>Web Development</p>
                  <small>Frontend & Full-Stack Development</small>
                </div>
              </div>

              <div className="detail-item">
                <span className="detail-number">03</span>
                <div>
                  <strong>Based in</strong>
                  <p>Nigeria</p>
                  <small>Open to remote opportunities</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="skills section-container" id="skills">
          <div className="section-heading">
            <p className="section-eyebrow">MY TOOLKIT</p>
            <h2>
              Technologies I <span>work with.</span>
            </h2>
            <p className="section-description">
              Tools and technologies I use to design, build, and improve digital
              experiences.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-card" key={skill}>
                <span className="skill-index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="skill-name">{skill}</span>
                <span className="skill-arrow">↗</span>
              </div>
            ))}
          </div>
        </section>

        <section className="projects section-container" id="projects">
          <div className="section-heading projects-heading">
            <div>
              <p className="section-eyebrow">SELECTED WORK</p>
              <h2>
                Projects I've <span>worked on.</span>
              </h2>
            </div>
            <p className="section-description">
              A selection of projects, experiments, and digital products I've
              worked on.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className={`project-preview preview-${project.style}`}>
                  <div className="preview-topbar">
                    <span className="preview-dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="preview-number">{project.number} / 05</span>
                  </div>

                  <div className="preview-content">
                    <span className="preview-category">{project.category}</span>
                    <h3>{project.name}</h3>
                    <div className="preview-decoration">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>

                  <span className="preview-watermark">
                    {project.name.split(' ')[0]}
                  </span>
                </div>

                <div className="project-info">
                  <div className="project-title-row">
                    <div>
                      <p className="project-category">{project.category}</p>
                      <h3>{project.name}</h3>
                    </div>
                    <span className="project-number">{project.number}</span>
                  </div>

                  <p className="project-description">{project.description}</p>

                  <div className="project-tech">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <div className="project-footer">
                    <span className="project-status">
                      <span className="status-dot" />
                      {project.status}
                    </span>

                    <div className="project-links">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Visit ${project.name} website`}
                        >
                          Live Site ↗
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`View ${project.name} source code on GitHub`}
                        >
                          GitHub ↗
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact section-container" id="contact">
          <div className="contact-panel">
            <p className="section-eyebrow">GET IN TOUCH</p>
            <h2>
              Have an idea? Or Do you need a website for your business.
              <br />
              Let's build <span>something great.</span>
            </h2>
            <p className="contact-description">
              Whether you need a website, have a project idea, or want to
              collaborate, I'd love to hear from you.
            </p>

            <a className="button button-primary contact-button" href="mailto:meneakpode@gmail.com">
              Let's Work Together <span>↗</span>
            </a>

            <div className="contact-links">
              <a href="mailto:meneakpode@gmail.com">
                <span>Email</span>
                meneakpode@gmail.com
              </a>

              <a
                href="https://github.com/meneakpode-spec"
                target="_blank"
                rel="noreferrer"
              >
                <span>GitHub</span>
                github.com/meneakpode-spec
              </a>

              <a href="tel:+2348128676041">
                <span>Whatsapp Number</span>
                +234 812 867 6041
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="logo">
          Philip<span>Dev.</span>
        </a>
        
        <span>© {new Date().getFullYear()} All rights reserved.</span>
      </footer>
    </div>
  )
}

export default App
