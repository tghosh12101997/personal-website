import { useState, useEffect } from 'react'
import { projects, FILTER_OPTIONS, getProjectById, matchesFilter, getRelatedProjects } from './projectData.js'

/* photo.png must live in public/photo.png for Vite static serving */

const LINKS = {
  github: 'https://github.com/tghosh12101997',
  website: 'https://ghoshtathagata.de/',
  linkedin: 'https://www.linkedin.com/in/t-ghosh/',
  email: 'mailto:contact@example.com',
  cv: '/Tathagata_Ghosh_Resume.pdf',
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Blog', href: LINKS.website },
]

const JOURNEY = [
  {
    title: 'Started with Data',
    period: '2019 – 2021',
    text: 'Worked on data engineering, research datasets, dashboards, and backend systems.',
    tags: ['Python', 'SQL', 'ETL', 'Data Pipelines', 'APIs'],
  },
  {
    title: 'Discovered the Gap',
    period: '2021',
    text: 'Great systems need great interfaces. I saw how user experience and product thinking drive real impact.',
    tags: ['Dashboards', 'Users', 'Product Thinking'],
  },
  {
    title: 'Learned Frontend',
    period: '2021 – 2022',
    text: 'Learned modern frontend to build intuitive, accessible interfaces and ship features users love.',
    tags: ['React', 'JavaScript', 'HTML/CSS', 'UI/UX'],
  },
  {
    title: 'Evolved into Full-Stack',
    period: '2022 – Now',
    text: 'Bridging data, backend, and frontend to build end-to-end products that are scalable, reliable, and useful.',
    tags: ['React', 'Node.js', 'Python', 'PostgreSQL', 'Docker', 'APIs'],
  },
]

const SKILLS = [
  { category: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS', 'HTML5/CSS3', 'Next.js'], level: 85 },
  { category: 'Backend', items: ['Node.js', 'Python', 'FastAPI', 'Express.js', 'REST APIs'], level: 90 },
  { category: 'Data', items: ['Python', 'SQL', 'Pandas', 'ETL/Pipelines', 'Data Modeling'], level: 92 },
  { category: 'DevOps', items: ['Docker', 'AWS/GCP basics', 'Git & GitHub', 'CI/CD', 'Linux'], level: 78 },
]

const STATS = [
  { value: '15+', label: 'Projects Completed' },
  { value: '5+', label: 'Years of Experience' },
  { value: '10+', label: 'Technologies' },
  { value: '∞', label: 'Curiosity' },
]

const VALUE_CARDS = [
  { title: 'End-to-end Ownership', text: 'I take ideas from concept to production.' },
  { title: 'Better Decisions', text: 'Understanding the full stack leads to smarter choices.' },
  { title: 'Faster Iteration', text: 'I build, test, and ship features quickly.' },
  { title: 'User-Centric Impact', text: 'I design experiences that people love to use.' },
  { title: 'Scalable & Reliable', text: 'I build systems that grow and stay resilient.' },
]

const EXPERIENCE = [
  {
    role: 'Full-Stack Developer / Platform Builder',
    company: 'OWIPL',
    period: 'Oct 2024 – Present',
    location: 'Remote',
    text: 'Developed full-stack HR automation and analytics concepts, including platform workflows, dashboards, backend logic, and user-facing operational tools.',
  },
  {
    role: 'Data Science and Visualization Student Assistant',
    company: 'Helmholtz-Zentrum Dresden-Rossendorf (HZDR)',
    period: 'Apr 2024 – Mar 2025',
    location: 'Dresden, Germany',
    text: 'Built DRACO DataMaster, a FAIR-oriented research data infrastructure combining metadata pipelines, MongoDB, MinIO, RDF/OWL, and Streamlit dashboards.',
  },
  {
    role: 'Research Data Management Assistant',
    company: 'Otto-von-Guericke Universität Magdeburg',
    period: 'Mar 2023 – Sep 2023',
    location: 'Magdeburg, Germany',
    text: 'Supported research data stewardship, DMP workflows, FAIR/CARE-aligned documentation, and bilingual web content for researchers.',
  },
]

function SafeImage({ src, alt, className }) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div className={`${className || ''} imagePlaceholder`}>
        <span>{alt || 'Project visual'}</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  )
}

function ProfilePhoto() {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return <span className="profile-fallback" aria-hidden="true">TG</span>
  }

  return (
    <img
      src="/photo.png"
      alt="Tathagata Ghosh"
      className="profile-img"
      onError={() => setFailed(true)}
    />
  )
}

function ArchitectureFlow({ architecture }) {
  const steps = architecture.split('→').map((s) => s.trim()).filter(Boolean)

  return (
    <div className="architecture-flow">
      {steps.map((step, i) => (
        <span key={step} className="arch-step-wrap">
          <span className="arch-step">{step}</span>
          {i < steps.length - 1 && <span className="arch-arrow" aria-hidden="true">→</span>}
        </span>
      ))}
    </div>
  )
}

function Navbar({ onContact, onHome }) {
  const [open, setOpen] = useState(false)

  const handleNav = (href, external) => {
    setOpen(false)
    if (!external && href.startsWith('#')) {
      onHome()
    }
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a href="#home" className="brand" onClick={() => { setOpen(false); onHome() }}>
          <span className="brand-logo">TG</span>
          <span className="brand-name">TATHAGATA GHOSH</span>
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>

        <nav className={`nav ${open ? 'nav-open' : ''}`}>
          <ul className="nav-list">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                  onClick={() => handleNav(link.href, link.href.startsWith('http'))}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="nav-right">
            <span className="theme-icon" aria-hidden="true">☀</span>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => { setOpen(false); onContact() }}>
              Get In Touch
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}

function JourneyCard() {
  return (
    <aside className="journey-card glass">
      <p className="journey-label">MY JOURNEY</p>
      <h2 className="journey-title">From Data to Full-Stack Impact</h2>
      <ol className="journey-timeline">
        {JOURNEY.map((item) => (
          <li key={item.title} className="journey-item">
            <div className="journey-dot" aria-hidden="true" />
            <div className="journey-body">
              <div className="journey-head">
                <h3>{item.title}</h3>
                <span className="journey-period">{item.period}</span>
              </div>
              <p>{item.text}</p>
              <p className="journey-tags">{item.tags.join(' · ')}</p>
            </div>
          </li>
        ))}
      </ol>
    </aside>
  )
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-left">
        <span className="pill">FULL-STACK DEVELOPER</span>
        <h1 className="hero-title">
          I started with <span className="highlight">data</span>.<br />
          I learned <span className="highlight">frontend</span><br />
          to make it useful.<br />
          Now I build <span className="highlight">full-stack</span><br />
          systems.
        </h1>
        <p className="hero-sub">
          I turn complex data and backend systems into clean, reliable products that solve real problems.
        </p>
        <div className="hero-btns">
          <a href="#projects" className="btn btn-primary">View My Work</a>
          <a href={LINKS.cv} download className="btn btn-outline">Download CV</a>
        </div>
        <div className="social-row">
          <a href={LINKS.github} target="_blank" rel="noreferrer" className="social-btn">GitHub</a>
          <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="social-btn">LinkedIn</a>
          <a href={LINKS.email} className="social-btn">Email</a>
        </div>
      </div>

      <div className="hero-center">
        <div className="orbit-wrap">
          <div className="orbit-ring orbit-ring-1" aria-hidden="true" />
          <div className="orbit-ring orbit-ring-2" aria-hidden="true" />
          <div className="profile-frame">
            <ProfilePhoto />
          </div>
          <div className="floating-card glass">
            <p className="floating-title">Available for opportunities</p>
            <p className="floating-text">Open to full-time roles and impactful collaborations.</p>
          </div>
        </div>
      </div>

      <JourneyCard />
    </section>
  )
}

function ProjectCard({ project, onOpen, large }) {
  return (
    <article className={`project-card glass ${large ? 'project-card-large' : ''}`}>
      <div className="project-image-wrap">
        <SafeImage
          src={project.image}
          alt={project.title}
          className={`project-image grad-${project.id}`}
        />
        <span className="project-badge">{project.category}</span>
      </div>
      <div className="project-card-body">
        <div className="project-card-head">
          <div>
            <h3>{project.title}</h3>
            <p className="project-subtitle">{project.subtitle}</p>
          </div>
          <span className="project-status">{project.status}</span>
        </div>
        <p className="project-short">{project.short}</p>
        <div className="project-chips">
          {project.tech.slice(0, 5).map((t) => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>
        <p className="project-demonstrates">
          <strong>Demonstrates:</strong> {project.demonstrates}
        </p>
        <div className="project-actions">
          <button type="button" className="btn btn-primary btn-sm" onClick={() => onOpen(project.id)}>
            Case Study
          </button>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline btn-sm"
              onClick={(e) => e.stopPropagation()}
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

function ProjectFilters({ activeFilter, onFilterChange }) {
  return (
    <div className="filter-row" role="group" aria-label="Filter projects by category">
      {FILTER_OPTIONS.map((filter) => (
        <button
          key={filter}
          type="button"
          className={`filter-chip ${activeFilter === filter ? 'active' : ''}`}
          onClick={() => onFilterChange(filter)}
        >
          {filter}
        </button>
      ))}
    </div>
  )
}

function ProjectSection({ onOpen, activeFilter, onFilterChange }) {
  const featured = projects.filter((p) => p.featured).slice(0, 4)
  const filtered = projects.filter((p) => matchesFilter(p, activeFilter))

  const scrollToAll = () => {
    document.getElementById('all-projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <section id="projects" className="section">
        <div className="section-head">
          <h2>Selected Projects</h2>
          <p>Engineering work that connects data pipelines, backend systems, dashboards, and user-facing products.</p>
        </div>
        <div className="project-grid project-grid-featured">
          {featured.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={onOpen} large />
          ))}
        </div>
        <div className="section-cta">
          <button type="button" className="btn btn-outline" onClick={scrollToAll}>
            View All Projects
          </button>
        </div>
      </section>

      <section id="all-projects" className="section">
        <div className="section-head">
          <h2>All Projects</h2>
          <p>Browse by category — full-stack apps, data platforms, research software, and knowledge graphs.</p>
        </div>
        <ProjectFilters activeFilter={activeFilter} onFilterChange={onFilterChange} />
        <div className="project-grid project-grid-large">
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={onOpen} />
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="empty-filter">No projects match this filter.</p>
        )}
      </section>
    </>
  )
}

function RelatedProjects({ current, onOpen }) {
  const related = getRelatedProjects(current, 3)

  if (related.length === 0) return null

  return (
    <section className="section related-section">
      <h2>Related Projects</h2>
      <div className="related-grid">
        {related.map((p) => (
          <button key={p.id} type="button" className="related-card glass" onClick={() => onOpen(p.id)}>
            <div className="related-image-wrap">
              <SafeImage src={p.image} alt={p.title} className={`project-image grad-${p.id}`} />
            </div>
            <span className="related-title">{p.title}</span>
            <span className="related-sub">{p.subtitle}</span>
            <span className="related-cat">{p.category}</span>
          </button>
        ))}
      </div>
    </section>
  )
}

function ProjectDetail({ project, onBack, onOpenRelated }) {
  const screenshots = project.images.length > 0 ? project.images : [project.image].filter(Boolean)

  return (
    <div className="project-detail">
      <div className="case-hero glass">
        <button type="button" className="btn btn-ghost back-button" onClick={onBack}>
          ← Back to Projects
        </button>

        <div className="case-hero-grid">
          <div className="case-hero-text">
            <span className="project-badge">{project.category}</span>
            <h1>{project.title}</h1>
            <p className="case-subtitle">{project.subtitle}</p>
            <p className="case-positioning">{project.short}</p>
            <div className="project-actions">
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-primary">
                  View on GitHub
                </a>
              )}
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noreferrer" className="btn btn-outline">
                  Live Demo
                </a>
              )}
            </div>
          </div>
          <div className="case-image-wrap">
            <SafeImage
              src={project.image}
              alt={project.title}
              className={`case-image grad-${project.id}`}
            />
          </div>
        </div>

        <div className="case-meta-grid">
          <div className="case-meta-card glass">
            <span className="meta-label">Role</span>
            <span className="meta-value">{project.role}</span>
          </div>
          <div className="case-meta-card glass">
            <span className="meta-label">Type</span>
            <span className="meta-value">{project.type}</span>
          </div>
          <div className="case-meta-card glass">
            <span className="meta-label">Focus</span>
            <span className="meta-value">{project.focus}</span>
          </div>
          <div className="case-meta-card glass">
            <span className="meta-label">Status</span>
            <span className="meta-value">{project.status}</span>
          </div>
        </div>
      </div>

      <div className="case-section-grid">
        <section className="case-section glass">
          <h2>Overview</h2>
          <p>{project.overview}</p>
        </section>
        <section className="case-section glass">
          <h2>Problem</h2>
          <p>{project.problem}</p>
        </section>
        <section className="case-section glass">
          <h2>What I Built</h2>
          <p>{project.built}</p>
        </section>
        <section className="case-section glass">
          <h2>Architecture</h2>
          <ArchitectureFlow architecture={project.architecture} />
        </section>
        <section className="case-section glass">
          <h2>Key Features</h2>
          <ul className="feature-list">
            {project.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>
        <section className="case-section glass">
          <h2>Tech Stack</h2>
          <div className="tech-cloud">
            {project.tech.map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
          </div>
        </section>
        <section className="case-section glass case-section-wide">
          <h2>What It Demonstrates</h2>
          <p>{project.demonstrates}</p>
        </section>
        <section className="case-section glass case-section-wide">
          <h2>README-style Details</h2>
          <p>{project.readme}</p>
        </section>
        <section className="case-section glass case-section-wide">
          <h2>Screenshots / Visuals</h2>
          <div className="screenshot-grid">
            {screenshots.length > 0 ? (
              screenshots.map((src) => (
                <SafeImage key={src} src={src} alt={`${project.title} screenshot`} className={`screenshot grad-${project.id}`} />
              ))
            ) : (
              <SafeImage src="" alt={project.title} className={`screenshot grad-${project.id}`} />
            )}
          </div>
        </section>
        <section className="case-section glass case-section-wide">
          <h2>Next Improvements</h2>
          <ul className="feature-list">
            {project.next.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      <RelatedProjects current={project} onOpen={onOpenRelated} />
    </div>
  )
}

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-head">
        <h2>Skills</h2>
        <p>Technologies and domains I work with across the stack.</p>
      </div>
      <div className="skills-grid">
        {SKILLS.map((group) => (
          <article key={group.category} className="skill-card glass">
            <div className="skill-head">
              <h3>{group.category}</h3>
              <div className="skill-dots" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((d) => (
                  <span key={d} className={d <= Math.round(group.level / 20) ? 'dot active' : 'dot'} />
                ))}
              </div>
            </div>
            <div className="skill-bar" aria-hidden="true">
              <div className="skill-bar-fill" style={{ width: `${group.level}%` }} />
            </div>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

function Stats() {
  return (
    <section className="stats-section">
      <div className="stats-row glass">
        {STATS.map((s) => (
          <div key={s.label} className="stat-item">
            <span className="stat-num">{s.value}</span>
            <span className="stat-text">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function WhyFullStack() {
  return (
    <section className="section why-section">
      <div className="why-head glass">
        <h2>I build the bridge between <span className="highlight">data</span> and <span className="highlight">decisions</span>.</h2>
        <p>
          Full-stack development lets me own the entire problem space: from data pipelines to user interfaces.
          I enjoy turning complexity into clarity and building products that create real impact.
        </p>
      </div>
      <div className="value-grid">
        {VALUE_CARDS.map((card) => (
          <article key={card.title} className="value-card glass">
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="section-head">
        <h2>Experience</h2>
        <p>Roles where I connected data systems, research software, and product development.</p>
      </div>
      <div className="experience-list">
        {EXPERIENCE.map((job) => (
          <article key={`${job.company}-${job.period}`} className="exp-card glass">
            <div className="exp-top">
              <div>
                <h3>{job.role}</h3>
                <p className="exp-company">{job.company}</p>
              </div>
              <div className="exp-meta">
                <span>{job.period}</span>
                <span>{job.location}</span>
              </div>
            </div>
            <p>{job.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section">
      <div className="about-card glass">
        <h2>About Me</h2>
        <p>
          I am a developer and research data engineer passionate about building meaningful, data-driven products.
          My work combines computer science, data engineering, and design to solve real-world problems.
        </p>
        <p>
          I enjoy turning complex datasets into simple, delightful tools that enable researchers, analysts,
          and decision makers to explore, understand, and act with confidence.
        </p>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 Tathagata Ghosh. All rights reserved.</p>
    </footer>
  )
}

function HomePage({ onOpenProject, activeFilter, onFilterChange }) {
  return (
    <>
      <Hero />
      <ProjectSection onOpen={onOpenProject} activeFilter={activeFilter} onFilterChange={onFilterChange} />
      <Skills />
      <Stats />
      <WhyFullStack />
      <Experience />
      <About />
    </>
  )
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeFilter, setActiveFilter] = useState('All')

  const openProject = (id) => {
    setSelectedProject(id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const closeProject = () => {
    setSelectedProject(null)
    setTimeout(() => {
      document.getElementById('all-projects')?.scrollIntoView({ behavior: 'smooth' })
        || document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
    }, 50)
  }

  const scrollToContact = () => {
    setSelectedProject(null)
    setTimeout(() => {
      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
    }, 50)
  }

  useEffect(() => {
    const hash = window.location.hash.replace('#', '')
    if (hash.startsWith('project/')) {
      const id = hash.replace('project/', '')
      if (getProjectById(id)) {
        setSelectedProject(id)
      }
    }
  }, [])

  useEffect(() => {
    if (selectedProject) {
      window.history.replaceState(null, '', `#project/${selectedProject}`)
    } else if (window.location.hash.startsWith('#project/')) {
      window.history.replaceState(null, '', window.location.pathname)
    }
  }, [selectedProject])

  const project = selectedProject ? getProjectById(selectedProject) : null

  return (
    <div className="app">
      <Navbar onContact={scrollToContact} onHome={closeProject} />
      <main>
        {project ? (
          <ProjectDetail
            project={project}
            onBack={closeProject}
            onOpenRelated={openProject}
          />
        ) : (
          <HomePage
            onOpenProject={openProject}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />
        )}
      </main>
      <Footer />
    </div>
  )
}
