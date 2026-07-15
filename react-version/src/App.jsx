import { useState, useEffect } from 'react'
import { projects, FILTER_OPTIONS, getProjectById, matchesFilter, getRelatedProjects, getProjectProof } from './projectData.js'
import { CAREER_EVOLUTION_STAGES, EXPERIENCE } from './experienceData.js'
import { SKILL_GROUPS, SKILL_LEGEND, STRENGTHENING_ITEMS, getLevelMeta } from './skillsData.js'
import { RESEARCH_IDEAS, getConnectedIdeas } from './researchIdeasData.js'
import { CERTIFICATIONS } from './certificationsData.js'

/* photo.png must live in public/photo.png for Vite static serving */

const LINKS = {
  github: 'https://github.com/tghosh12101997',
  website: 'https://ghoshtathagata.de/',
  linkedin: 'https://www.linkedin.com/in/t-ghosh/',
  email: 'mailto:gh.tathagata@gmail.com',
  emailDisplay: 'gh.tathagata@gmail.com',
  phone: 'tel:+4915208258194',
  phoneDisplay: '+49 152 0825 8194',
  address: '0402, Wather-Rathenau str. 56, Magdeburg, Germany',
  cv: '/Tathagata_Ghosh_Resume.pdf',
}

const CONTACT_DETAILS = [
  { label: 'Address', value: LINKS.address, href: null },
  { label: 'Email', value: LINKS.emailDisplay, href: LINKS.email },
  { label: 'Phone', value: LINKS.phoneDisplay, href: LINKS.phone },
  { label: 'LinkedIn', value: 'linkedin.com/in/t-ghosh', href: LINKS.linkedin },
  { label: 'GitHub', value: 'github.com/tghosh12101997', href: LINKS.github },
  { label: 'Website', value: 'ghoshtathagata.de', href: LINKS.website },
]

const NAV_ITEMS = [
  { label: 'Home', type: 'home', href: '#home' },
  { label: 'Projects', type: 'section', href: '#projects' },
  { label: 'Experience', type: 'section', href: '#experience' },
  { label: 'Skills', type: 'section', href: '#skills' },
  { label: 'Research Ideas', type: 'section', href: '#research-ideas' },
  { label: 'Open Science', type: 'view', view: 'openScience' },
  { label: 'About', type: 'section', href: '#about' },
  { label: 'Contact', type: 'section', href: '#contact' },
]

const OPEN_SCIENCE_LAB = [
  {
    id: 'rdj-visualizer',
    title: 'Research Data Journey Visualizer',
    status: 'Concept / Prototype planned',
    description: 'An interactive visualization showing how research data moves from experiment to metadata, repository, discovery, reuse, and long-term preservation.',
    whyItMatters: 'It explains the research data lifecycle visually and connects my DRACO, FAIR, and repository interests.',
    relatedProjects: ['draco', 'papergraph'],
    tech: ['React', 'D3.js', 'RDF', 'Streamlit', 'Metadata APIs'],
  },
  {
    id: 'mini-cds-search',
    title: 'Mini-CDS Semantic Search',
    status: 'Prototype planned',
    description: 'A prototype search interface inspired by research repositories, using metadata, embeddings, FAISS, and knowledge graph context to improve discovery.',
    whyItMatters: 'It connects my KG-LLM-QA and PaperGraph work with repository-style search and discovery.',
    relatedProjects: ['kgllmqa', 'papergraph'],
    tech: ['Python', 'FAISS', 'Embeddings', 'RDF', 'FastAPI'],
  },
  {
    id: 'fair-score',
    title: 'FAIR Score Calculator',
    status: 'Prototype planned',
    description: 'An interactive tool that checks dataset or repository metadata against FAIR dimensions: Findable, Accessible, Interoperable, and Reusable.',
    whyItMatters: 'It demonstrates practical FAIR thinking and could support better metadata quality during upload workflows.',
    relatedProjects: ['draco', 'insurancefraud'],
    tech: ['Python', 'JSON-LD', 'RDF', 'React', 'Metadata Validation'],
  },
  {
    id: 'contribution-ideas',
    title: 'Open Science Contribution Ideas',
    status: 'Writing in progress',
    description: 'A short proposal-style page showing ideas I would explore in a research software team: semantic search, automated metadata assistance, and multilingual discovery.',
    whyItMatters: 'It shows technical vision and alignment with open science, not only coding ability.',
    relatedProjects: ['kgllmqa', 'papergraph', 'draco'],
    tech: ['Research Software', 'Metadata', 'Semantic Search', 'Documentation'],
    opensView: true,
  },
]

const OPEN_SCIENCE_PROPOSALS = [
  {
    id: 'semantic-search',
    title: 'Semantic search enhancement for research records',
    problem: 'Research repositories often rely on keyword search, which misses conceptual connections between datasets, publications, and experimental metadata.',
    idea: 'Build a hybrid search layer that combines structured metadata, embeddings, and knowledge graph context to help researchers discover related records more naturally.',
    prototype: 'Start with a small corpus of sample records, extract metadata and RDF triples, index embeddings with FAISS, and build a simple search UI that shows both keyword and semantic matches with graph context.',
    relatedProof: ['PaperGraph AI', 'KG-LLM-QA', 'DRACO DataMaster'],
    relatedIds: ['papergraph', 'kgllmqa', 'draco'],
    tech: ['Python', 'FAISS', 'RDF/SPARQL', 'FastAPI', 'React'],
    learningPlan: {
      days30: 'Review CERN CDS/Invenio metadata models, prototype embedding pipeline on sample records, and map graph relationships.',
      days60: 'Build hybrid search API with metadata filters, semantic ranking, and basic graph context panel.',
      days90: 'Add evaluation queries, improve relevance tuning, and document architecture for team review.',
    },
  },
  {
    id: 'fair-assistant',
    title: 'FAIR metadata assistant for uploads',
    problem: 'Researchers often upload datasets with incomplete metadata, making records harder to find, understand, and reuse later.',
    idea: 'Create an upload-time assistant that suggests metadata fields, checks FAIR dimensions, and highlights gaps before publication.',
    prototype: 'Build a form-based upload flow with rule-based FAIR checks, suggested vocabulary from ontologies, and a simple score breakdown per FAIR principle.',
    relatedProof: ['DRACO DataMaster', 'Insurance Fraud Pipeline', 'Research Data Management work'],
    relatedIds: ['draco', 'insurancefraud'],
    tech: ['Python', 'JSON Schema', 'RDF/OWL', 'React', 'MongoDB'],
    learningPlan: {
      days30: 'Study FAIR assessment tools and repository upload workflows; define a minimal metadata schema and scoring rubric.',
      days60: 'Implement assistant logic with field suggestions, validation rules, and FAIR dimension feedback.',
      days90: 'Test with sample datasets, refine UX for researchers, and prepare integration notes for a real repository.',
    },
  },
  {
    id: 'multilingual-discovery',
    title: 'Multilingual discovery interface',
    problem: 'Scientific knowledge is published in many languages, but discovery interfaces are often English-centric, limiting access for international research communities.',
    idea: 'Design a discovery interface that supports multilingual metadata display, cross-language search, and language-aware filtering for research records.',
    prototype: 'Use bilingual metadata samples, add language tags to records, and build a UI that lets users search and browse in more than one language with clear provenance.',
    relatedProof: ['OVGU Research Data Management', 'PaperGraph AI', 'DRACO DataMaster'],
    relatedIds: ['papergraph', 'draco'],
    tech: ['React', 'i18n', 'Metadata APIs', 'Python', 'Elasticsearch or similar'],
    learningPlan: {
      days30: 'Research multilingual repository UX patterns and prepare bilingual sample metadata.',
      days60: 'Build prototype UI with language switching, translated field labels, and cross-language search.',
      days90: 'Evaluate discoverability with test queries, refine metadata mapping, and document scalability approach.',
    },
  },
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

function Navbar({ onContact, onHome, onOpenScience, onNavSection }) {
  const [open, setOpen] = useState(false)

  const handleNav = (item) => {
    setOpen(false)
    if (item.type === 'view' && item.view === 'openScience') {
      onOpenScience()
      return
    }
    if (item.type === 'home') {
      onHome()
      return
    }
    if (item.type === 'section') {
      onNavSection(item.href)
    }
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a href="#home" className="brand" onClick={(e) => { e.preventDefault(); setOpen(false); onHome() }}>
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
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href || '#'}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNav(item)
                  }}
                >
                  {item.label}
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

function CareerEvolution() {
  return (
    <section id="journey" className="section career-evolution">
      <div className="section-head">
        <h2>Career Evolution</h2>
        <p className="career-subtitle">Operations → Data → Research Infrastructure → Full-Stack Systems</p>
      </div>
      <div className="career-intro glass">
        <p>
          My path was not linear, and that is the point. I started in operations, where I saw how real workflows depend on timing, coordination, reporting, and reliable information.
          Then I moved into data, where I learned how to measure systems and turn raw information into insight.
          Research software taught me how to structure complex scientific data so it can be reused and trusted.
          Frontend development taught me how to make that work visible and usable.
          Full-stack development now lets me connect the whole chain: data, backend logic, databases, interfaces, and users.
        </p>
      </div>
      <div className="evolution-grid">
        {CAREER_EVOLUTION_STAGES.map((stage) => (
          <article key={stage.stage} className="evolution-card glass">
            <div className="career-stage-num">Stage {stage.stage}</div>
            <h3>{stage.title}</h3>
            <p className="career-stage-org">{stage.period}</p>
            <p className="career-stage-text">{stage.text}</p>
            <div className="evolution-tags">
              {stage.tags.map((tag) => (
                <span key={tag} className="skill-tag">{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function OpenScienceLab({ onOpenProject, onOpenScienceView }) {
  return (
    <section id="open-science-lab" className="section open-science-lab">
      <div className="section-head">
        <h2>Open Science Lab</h2>
        <p>Small prototypes and ideas for research repositories, FAIR metadata, semantic discovery, and open science infrastructure.</p>
      </div>
      <div className="lab-grid">
        {OPEN_SCIENCE_LAB.map((lab) => (
          <article key={lab.id} className="lab-card glass">
            <div className="lab-card-head">
              <h3>{lab.title}</h3>
              <span className="status-badge">{lab.status}</span>
            </div>
            <p className="lab-description">{lab.description}</p>
            <div className="lab-why">
              <span className="lab-label">Why it matters</span>
              <p>{lab.whyItMatters}</p>
            </div>
            <div className="lab-related">
              <span className="lab-label">Related projects</span>
              <div className="lab-related-links">
                {lab.relatedProjects.map((pid) => {
                  const proj = getProjectById(pid)
                  return proj ? (
                    <button key={pid} type="button" className="related-link-btn" onClick={() => onOpenProject(pid)}>
                      {proj.title}
                    </button>
                  ) : null
                })}
              </div>
            </div>
            <div className="lab-tech">
              {lab.tech.map((t) => (
                <span key={t} className="skill-tag">{t}</span>
              ))}
            </div>
            {lab.opensView && (
              <button type="button" className="btn btn-outline btn-sm" onClick={onOpenScienceView}>
                Read Contribution Ideas
              </button>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

function OpenSciencePledge() {
  return (
    <section className="section open-science-pledge">
      <div className="pledge-card glass">
        <h2>Open Science Pledge</h2>
        <p>
          I believe research software should make knowledge easier to preserve, discover, understand, and reuse.
          My goal is to build systems that respect metadata, reproducibility, openness, and user needs.
          Whether the system is a dashboard, repository interface, knowledge graph, or search tool, the purpose is the same:
          help people turn complex information into shared progress.
        </p>
      </div>
    </section>
  )
}

function OpenScienceView({ onBack, onOpenProject }) {
  return (
    <div className="open-science-view">
      <div className="os-view-hero glass">
        <button type="button" className="btn btn-ghost back-button" onClick={onBack}>
          ← Back to Home
        </button>
        <h1>Open Science &amp; Repository Ideas</h1>
        <p className="os-view-intro">
          If I joined a research software team, these are the kinds of problems I would be excited to explore.
          Each idea below connects to work I have already done in metadata, knowledge graphs, FAIR data, and user-facing research tools.
        </p>
      </div>

      <div className="proposal-grid">
        {OPEN_SCIENCE_PROPOSALS.map((proposal) => (
          <article key={proposal.id} className="proposal-card glass">
            <h2>{proposal.title}</h2>

            <div className="proposal-block">
              <h3>Problem</h3>
              <p>{proposal.problem}</p>
            </div>

            <div className="proposal-block">
              <h3>Idea</h3>
              <p>{proposal.idea}</p>
            </div>

            <div className="proposal-block">
              <h3>How I would prototype it</h3>
              <p>{proposal.prototype}</p>
            </div>

            <div className="proposal-block">
              <h3>Related portfolio proof</h3>
              <div className="proposal-proof-links">
                {proposal.relatedIds.map((pid) => {
                  const proj = getProjectById(pid)
                  return proj ? (
                    <button key={pid} type="button" className="related-link-btn" onClick={() => onOpenProject(pid)}>
                      {proj.title}
                    </button>
                  ) : null
                })}
              </div>
            </div>

            <div className="proposal-block">
              <h3>Tech stack</h3>
              <div className="lab-tech">
                {proposal.tech.map((t) => (
                  <span key={t} className="skill-tag">{t}</span>
                ))}
              </div>
            </div>

            <div className="proposal-block learning-plan">
              <h3>Learning plan</h3>
              <div className="learning-grid">
                <div className="learning-item">
                  <span className="learning-days">First 30 days</span>
                  <p>{proposal.learningPlan.days30}</p>
                </div>
                <div className="learning-item">
                  <span className="learning-days">Days 31–60</span>
                  <p>{proposal.learningPlan.days60}</p>
                </div>
                <div className="learning-item">
                  <span className="learning-days">Days 61–90</span>
                  <p>{proposal.learningPlan.days90}</p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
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
          <a href={LINKS.phone} className="social-btn">Phone</a>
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
  const proof = getProjectProof(project)
  const connected = getConnectedIdeas(project.id)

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
        <section className="case-section glass case-section-wide connected-ideas">
          <h2>Ideas connected to this project</h2>
          {connected.ideas.length > 0 && (
            <ul className="connected-ideas-list">
              {connected.ideas.map((idea) => (
                <li key={idea}>{idea}</li>
              ))}
            </ul>
          )}
          {connected.note && <p>{connected.note}</p>}
          {!connected.note && connected.ideas.length === 0 && (
            <p>This project supports my broader direction of turning complex data systems into usable software.</p>
          )}
        </section>
        <section className="case-section glass case-section-wide project-proof-block">
          <h2>What this project proves</h2>
          <div className="proof-grid">
            <div className="proof-item">
              <span className="proof-label">Technical proof</span>
              <p>{proof.technical}</p>
            </div>
            <div className="proof-item">
              <span className="proof-label">Product proof</span>
              <p>{proof.product}</p>
            </div>
            {proof.research && (
              <div className="proof-item proof-research">
                <span className="proof-label">Research / open-science proof</span>
                <p>{proof.research}</p>
              </div>
            )}
          </div>
        </section>
        {project.openScienceRelevance && (
          <section className="case-section glass case-section-wide relevance-block">
            <h2>Why this matters for research software</h2>
            <p>{project.openScienceRelevance}</p>
          </section>
        )}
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

function LevelIndicator({ level, size }) {
  const meta = getLevelMeta(level)
  const barClass = size === 'mini' ? 'skill-mini-bar' : 'level-bar'
  const fillClass = size === 'mini' ? 'skill-mini-fill' : 'level-fill'
  const dotsClass = size === 'mini' ? 'category-level-dots mini' : 'category-level-dots'

  return (
    <div className={`level-indicator ${size || 'full'}`}>
      <div className={barClass} aria-hidden="true">
        <div
          className={`${fillClass} ${meta.className}`}
          style={{ width: `${meta.fill}%` }}
        />
      </div>
      <div className={dotsClass} aria-hidden="true">
        {[1, 2, 3, 4].map((d) => (
          <span key={d} className={d <= meta.dots ? `level-dot active ${meta.className}` : 'level-dot'} />
        ))}
      </div>
    </div>
  )
}

function SkillChip({ skill }) {
  const meta = getLevelMeta(skill.level)
  return (
    <span
      className={`skill-chip ${meta.className}`}
      title={`${skill.name} — ${meta.label}`}
    >
      {skill.name}
    </span>
  )
}

function SkillCategoryCard({ group }) {
  const categoryMeta = getLevelMeta(group.overallLevel)

  return (
    <article className="skill-category-card glass">
      <div className="skill-card-header">
        <div className="skill-card-title-row">
          <h3>{group.name}</h3>
          <span className={`skill-level-label ${categoryMeta.className}`}>{categoryMeta.label}</span>
        </div>
        <p className="category-summary">{group.summary}</p>
        <LevelIndicator level={group.overallLevel} />
      </div>
      <div className="skill-chip-grid">
        {group.skills.map((skill) => (
          <SkillChip key={skill.name} skill={skill} />
        ))}
      </div>
    </article>
  )
}

function ResearchIdeasFromPractice({ onOpenProject }) {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="research-ideas" className="section research-ideas-section">
      <div className="section-head">
        <h2>Research Ideas From Practice</h2>
        <p className="research-ideas-subtitle">
          Ideas that came from seeing real problems in operations, research data, documentation, and AI systems.
        </p>
      </div>

      <div className="research-ideas-intro glass">
        <p>
          These ideas were not developed in isolation. They grew from repeated problems I saw across operational workflows,
          research data infrastructure, FAIR documentation, knowledge graphs, and AI-assisted systems: important context gets lost,
          systems remember the wrong details, and useful knowledge often fails to reach users in a usable form.
        </p>
      </div>

      <div className="idea-grid">
        {RESEARCH_IDEAS.map((idea) => (
          <article key={idea.id} className="idea-card-large glass">
            <div className="idea-card-top">
              <div className="idea-badges">
                <span className="idea-badge">Research Idea</span>
                <span className="idea-badge badge-practice">From Practice</span>
                <span className="idea-badge badge-future">Future Prototype</span>
              </div>
              <span className="idea-status">{idea.status}</span>
            </div>

            <h3>{idea.title}</h3>
            <p className="idea-tagline">{idea.tagline}</p>

            <div className="idea-block idea-origin">
              <span className="idea-label">Origin</span>
              <p>{idea.origin}</p>
            </div>

            <div className="idea-block">
              <span className="idea-label">Problem</span>
              <p>{idea.problem}</p>
            </div>

            <div className="idea-block">
              <span className="idea-label">Idea</span>
              <p>{idea.idea}</p>
            </div>

            <div className="idea-block">
              <span className="idea-label">System concept</span>
              <ArchitectureFlow architecture={idea.systemConcept} />
            </div>

            <div className="idea-block idea-stack">
              <span className="idea-label">Possible tech stack</span>
              <div className="lab-tech">
                {idea.techStack.map((t) => (
                  <span key={t} className="skill-tag">{t}</span>
                ))}
              </div>
            </div>

            <div className="idea-block">
              <span className="idea-label">What it demonstrates</span>
              <p>{idea.demonstrates}</p>
            </div>

            <div className="idea-block idea-related">
              <span className="idea-label">Related projects</span>
              <div className="idea-related-links">
                {idea.relatedProjectIds.map((pid) => {
                  const proj = getProjectById(pid)
                  return proj ? (
                    <button key={pid} type="button" className="related-link-btn" onClick={() => onOpenProject(pid)}>
                      {proj.title}
                    </button>
                  ) : null
                })}
                {idea.relatedLabels.filter((label) => label.includes('concept')).map((label) => (
                  <span key={label} className="skill-tag">{label}</span>
                ))}
              </div>
            </div>

            <button type="button" className="btn btn-outline btn-sm" onClick={scrollToProjects}>
              View related projects
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}

function SkillsMatrix() {
  return (
    <section id="skills" className="section skills-matrix">
      <div className="section-head">
        <h2>Skills Matrix</h2>
        <p>Category bars show overall strength; chip color shows each skill&apos;s level — hover a chip for the full label.</p>
      </div>

      <div className="skills-legend glass">
        {SKILL_LEGEND.map((item) => (
          <div key={item.level} className="legend-item">
            <span className="legend-level">{item.level}</span>
            <span className="legend-text">{item.text}</span>
          </div>
        ))}
      </div>

      <div className="skills-matrix-grid">
        {SKILL_GROUPS.map((group) => (
          <SkillCategoryCard key={group.name} group={group} />
        ))}
      </div>
    </section>
  )
}

function CurrentlyStrengthening() {
  return (
    <section className="section currently-strengthening">
      <div className="section-head">
        <h2>Currently Strengthening</h2>
        <p>
          To grow further as a full-stack and research software developer, I am currently strengthening the production-side stack around typed frontend development, Java/Spring Boot, testing, CI/CD, and deployment.
        </p>
      </div>
      <div className="growth-grid">
        {STRENGTHENING_ITEMS.map((item) => (
          <article key={item} className="growth-card glass">
            <span className="growth-icon" aria-hidden="true">↗</span>
            <h3>{item}</h3>
            <p>Active growth area</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Certifications() {
  return (
    <section id="certifications" className="section certifications-section">
      <div className="section-head">
        <h2>Certifications &amp; Training</h2>
        <p>Cloud, data platform, SAP, process improvement, and research-relevant training that supports my full-stack and data engineering work.</p>
      </div>

      <div className="cert-grid">
        {CERTIFICATIONS.map((cert) => (
          <article
            key={cert.id}
            className={`cert-card glass ${cert.featured ? 'cert-card-featured' : 'cert-card-compact'}`}
          >
            <div className="cert-card-head">
              <div>
                <span className="cert-status">{cert.status}</span>
                <h3>{cert.title}</h3>
                <p className="cert-subtitle">{cert.subtitle}</p>
              </div>
              <div className="cert-meta">
                <span className="cert-issuer">{cert.issuer}</span>
                {cert.date && <span className="cert-duration">{cert.date}</span>}
                {cert.duration && <span className="cert-duration">{cert.duration}</span>}
                {cert.certificateId && (
                  <span className="cert-duration">ID: {cert.certificateId}</span>
                )}
              </div>
            </div>

            <p className="cert-summary">{cert.summary}</p>

            {cert.partners?.length > 0 && (
              <div className="cert-partners">
                {cert.partners.map((partner) => (
                  <span key={partner} className="cert-partner-badge">{partner}</span>
                ))}
              </div>
            )}

            {cert.highlights?.length > 0 && (
              <div className="cert-block">
                <span className="cert-label">What it covered</span>
                <ul className="cert-list">
                  {cert.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {cert.modules?.length > 0 && (
              <div className="cert-block">
                <span className="cert-label">{cert.modulesLabel || 'Modules'}</span>
                <ul className="cert-list cert-list-compact">
                  {cert.modules.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {cert.relatedRole && (
              <div className="cert-block">
                <span className="cert-label">Related experience</span>
                <p className="cert-related">{cert.relatedRole}</p>
              </div>
            )}

            {cert.tech?.length > 0 && (
              <div className="lab-tech cert-tech">
                {cert.tech.map((t) => (
                  <span key={t} className="skill-tag">{t}</span>
                ))}
              </div>
            )}

            {(cert.verifyUrl || cert.courseUrl) && (
              <div className="cert-links">
                {cert.verifyUrl && (
                  <a href={cert.verifyUrl} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
                    Verify badge
                  </a>
                )}
                {cert.courseUrl && (
                  <a href={cert.courseUrl} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
                    View course
                  </a>
                )}
              </div>
            )}

            {cert.images?.length > 0 && (
              <div className={`cert-images ${cert.featured ? '' : 'cert-images-single'}`}>
                {cert.images.map((img) => (
                  <SafeImage
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    className="cert-image"
                  />
                ))}
              </div>
            )}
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
    <section id="experience" className="section experience-detailed">
      <div className="section-head">
        <h2>Experience</h2>
        <p>A non-linear path from operations and reporting to research data infrastructure, knowledge graphs, and full-stack product development.</p>
      </div>
      <div className="experience-timeline">
        {EXPERIENCE.map((job, index) => (
          <article key={`${job.organization}-${job.period}`} className="experience-card experience-card-large">
            <div className="exp-marker" aria-hidden="true">
              <span className="exp-marker-dot" />
              {index < EXPERIENCE.length - 1 && <span className="exp-marker-line" />}
            </div>
            <div className="exp-card-content experience-card-large">
              <div className="exp-top experience-meta">
                <div>
                  <p className="exp-company">{job.organization}</p>
                  <h3>{job.role}</h3>
                </div>
                <div className="exp-meta">
                  <span>{job.period}</span>
                  <span>{job.location}</span>
                </div>
              </div>

              <div className="experience-columns">
                <div className="experience-col">
                  <span className="exp-field-label">Context</span>
                  <p>{job.context}</p>
                </div>
                <div className="experience-col">
                  <span className="exp-field-label">What I did</span>
                  <p>{job.whatIDid}</p>
                </div>
              </div>

              <div className="exp-impact">
                <span className="impact-badge">Impact / What I learned</span>
                <p>{job.impact}</p>
              </div>

              <div className="exp-skills">
                {job.skills.map((skill) => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section about-section">
      <div className="section-head">
        <h2>About Me</h2>
        <p>Full-stack developer and research software engineer — from shop floors and service operations to FAIR data, knowledge graphs, and production SaaS.</p>
      </div>

      <div className="about-layout">
        <div className="about-card glass">
          <p className="about-lead">
            I&apos;m <strong>Tathagata Ghosh</strong>, based in <strong>Magdeburg, Germany</strong>. I build systems that connect complex data to clear, trustworthy interfaces — whether the context is manufacturing, clinical research, experimental physics, or maritime operations.
          </p>
          <p>
            My path was not linear. I started in <strong>operations at Brandix</strong>, redesigning garment production workflows with Lean, Kanban, Six Sigma, and Just-in-Time principles — learning early that reliable systems depend on visibility, coordination, and decisions made with live information. At <strong>TTEC</strong>, I moved into real-time operations, workforce management (IEX NICE, Aspect WFM), Power BI reporting, service-level monitoring, and fraud prevention — work that sharpened my instinct for metrics, escalation paths, and operational trust.
          </p>
          <p>
            That foundation carried into research software in Germany. At <strong>Universitätsklinikum Magdeburg (MIRACUM)</strong>, I built Python/SQL ETL pipelines and worked with FHIR, OMOP, and GDPR-aware clinical data integration. At <strong>Otto-von-Guericke Universität Magdeburg</strong>, I supported FAIR- and CARE-compliant research data management — RDMO, RADAR, bilingual RDM documentation, and later GCP-based cloud workflows with BigQuery, Terraform, and AI-assisted document extraction.
          </p>
          <p>
            At <strong>Helmholtz-Zentrum Dresden-Rossendorf (HZDR)</strong>, I designed <strong>DRACO DataMaster</strong>, a FAIR-oriented platform with ontology-driven knowledge graphs, MongoDB/MinIO ingestion, and interactive Streamlit/PyVis exploration. That work grew directly into my <strong>Master&apos;s thesis</strong> — turning unsorted experimental laser data into structured, reusable research infrastructure.
          </p>
          <p>
            Today I work as a <strong>freelance full-stack engineer at OWIPL</strong>, building <strong>Navik</strong> — a maritime SaaS platform with employer ERP and crew portals, hybrid MongoDB/PostgreSQL architecture, JWT auth, AI document extraction (PaddleOCR + Ollama), and Docker Compose deployment. Alongside product work, I keep exploring open science, semantic technologies, and research ideas that emerge from practice — because I care about software that preserves and shares knowledge, not just processes transactions.
          </p>
          <p>
            I&apos;m open to <strong>full-time roles</strong> in research software, data infrastructure, and full-stack product teams — especially where scientific trust, metadata, and user-facing clarity need to meet in one system.
          </p>
        </div>

        <aside className="about-aside glass">
          <h3>At a glance</h3>
          <dl className="about-facts">
            <div className="about-fact">
              <dt>Address</dt>
              <dd>{LINKS.address}</dd>
            </div>
            <div className="about-fact">
              <dt>Email</dt>
              <dd><a href={LINKS.email} className="about-contact-link">{LINKS.emailDisplay}</a></dd>
            </div>
            <div className="about-fact">
              <dt>Phone</dt>
              <dd><a href={LINKS.phone} className="about-contact-link">{LINKS.phoneDisplay}</a></dd>
            </div>
            <div className="about-fact">
              <dt>Current focus</dt>
              <dd>Full-stack SaaS · Research software · Data infrastructure</dd>
            </div>
            <div className="about-fact">
              <dt>Now building</dt>
              <dd>Navik @ OWIPL — maritime ERP &amp; crew platforms</dd>
            </div>
            <div className="about-fact">
              <dt>Thesis</dt>
              <dd>DRACO DataMaster — ontology-driven research data @ HZDR</dd>
            </div>
            <div className="about-fact">
              <dt>Strengths</dt>
              <dd>Python · SQL · React · FAIR/RDM · Knowledge graphs · Docker</dd>
            </div>
            <div className="about-fact">
              <dt>Also exploring</dt>
              <dd>Open science · SAP · GCP · LLM/OCR document workflows</dd>
            </div>
            <div className="about-fact">
              <dt>Open to</dt>
              <dd>Full-time roles · Research software teams · Impactful collaborations</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="contact-card glass">
        <h2>Contact</h2>
        <p>
          Interested in research software, full-stack development, or data infrastructure roles? I&apos;d love to hear from teams building products where data quality, openness, and usability matter.
        </p>

        <dl className="contact-details">
          {CONTACT_DETAILS.map((item) => (
            <div key={item.label} className="contact-detail">
              <dt>{item.label}</dt>
              <dd>
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="contact-detail-link"
                  >
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </dd>
            </div>
          ))}
        </dl>

        <div className="contact-links">
          <a href={LINKS.email} className="btn btn-outline btn-sm">Email</a>
          <a href={LINKS.phone} className="btn btn-outline btn-sm">Phone</a>
          <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">LinkedIn</a>
          <a href={LINKS.github} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">GitHub</a>
          <a href={LINKS.website} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">Website</a>
          <a href={LINKS.cv} download className="btn btn-primary btn-sm">Download CV</a>
        </div>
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

function HomePage({ onOpenProject, activeFilter, onFilterChange, onOpenScienceView }) {
  return (
    <>
      <Hero />
      <CareerEvolution />
      <About />
      <ProjectSection onOpen={onOpenProject} activeFilter={activeFilter} onFilterChange={onFilterChange} />
      <ResearchIdeasFromPractice onOpenProject={onOpenProject} />
      <OpenScienceLab onOpenProject={onOpenProject} onOpenScienceView={onOpenScienceView} />
      <OpenSciencePledge />
      <Experience />
      <SkillsMatrix />
      <CurrentlyStrengthening />
      <Certifications />
      <Stats />
      <WhyFullStack />
      <Contact />
    </>
  )
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeFilter, setActiveFilter] = useState('All')
  const [activeView, setActiveView] = useState('home')

  const openProject = (id) => {
    setSelectedProject(id)
    setActiveView('home')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const closeProject = () => {
    setSelectedProject(null)
    setTimeout(() => {
      document.getElementById('all-projects')?.scrollIntoView({ behavior: 'smooth' })
        || document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
    }, 50)
  }

  const goHome = () => {
    setSelectedProject(null)
    setActiveView('home')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openOpenScience = () => {
    setSelectedProject(null)
    setActiveView('openScience')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const closeOpenScience = () => {
    setActiveView('home')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToSection = (href) => {
    setSelectedProject(null)
    setActiveView('home')
    setTimeout(() => {
      const id = href.replace('#', '')
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }, 50)
  }

  const scrollToContact = () => {
    setSelectedProject(null)
    setActiveView('home')
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    }, 50)
  }

  useEffect(() => {
    const hash = window.location.hash.replace('#', '')
    if (hash.startsWith('project/')) {
      const id = hash.replace('project/', '')
      if (getProjectById(id)) {
        setSelectedProject(id)
        setActiveView('home')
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
      <Navbar
        onContact={scrollToContact}
        onHome={goHome}
        onOpenScience={openOpenScience}
        onNavSection={scrollToSection}
      />
      <main>
        {project ? (
          <ProjectDetail
            project={project}
            onBack={closeProject}
            onOpenRelated={openProject}
          />
        ) : activeView === 'openScience' ? (
          <OpenScienceView onBack={closeOpenScience} onOpenProject={openProject} />
        ) : (
          <HomePage
            onOpenProject={openProject}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            onOpenScienceView={openOpenScience}
          />
        )}
      </main>
      <Footer />
    </div>
  )
}
