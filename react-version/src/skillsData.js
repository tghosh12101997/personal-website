export const SKILL_LEVELS = {
  advanced: {
    label: 'Advanced',
    className: 'level-advanced',
    fill: 92,
    dots: 4,
  },
  intermediate: {
    label: 'Intermediate',
    className: 'level-intermediate',
    fill: 68,
    dots: 3,
  },
  working: {
    label: 'Working Knowledge',
    className: 'level-working',
    fill: 46,
    dots: 2,
  },
  learning: {
    label: 'Learning / Strengthening',
    className: 'level-learning',
    fill: 26,
    dots: 1,
  },
}

export function getLevelValue(level) {
  const map = { advanced: 4, intermediate: 3, working: 2, learning: 1 }
  return map[level] || 1
}

export function getLevelMeta(level) {
  return SKILL_LEVELS[level] || SKILL_LEVELS.learning
}

export const SKILL_LEGEND = [
  { level: 'Advanced', text: 'I can use it confidently in real projects.' },
  { level: 'Intermediate', text: 'I can build with it and improve through practice.' },
  { level: 'Working Knowledge', text: 'I have used it in prototypes or specific workflows.' },
  { level: 'Learning / Strengthening', text: 'I am actively improving it for production-level work.' },
]

export const SKILL_GROUPS = [
  {
    name: 'Programming & Web',
    overallLevel: 'intermediate',
    summary: 'Core programming and frontend foundation for building user-facing applications.',
    skills: [
      { name: 'Python', level: 'advanced' },
      { name: 'JavaScript', level: 'intermediate' },
      { name: 'React', level: 'intermediate' },
      { name: 'HTML5', level: 'advanced' },
      { name: 'CSS3', level: 'intermediate' },
      { name: 'TypeScript', level: 'learning' },
      { name: 'Node.js', level: 'working' },
      { name: 'Express.js', level: 'working' },
      { name: 'Java / Spring Boot', level: 'learning' },
    ],
  },
  {
    name: 'Backend & APIs',
    overallLevel: 'intermediate',
    summary: 'Backend services, API integration, routing, and application logic.',
    skills: [
      { name: 'FastAPI', level: 'intermediate' },
      { name: 'REST APIs', level: 'intermediate' },
      { name: 'API Integration', level: 'intermediate' },
      { name: 'Flask', level: 'working' },
      { name: 'Server-rendered Web Apps', level: 'intermediate' },
      { name: 'Authentication Concepts', level: 'working' },
      { name: 'Backend Architecture', level: 'working' },
    ],
  },
  {
    name: 'Databases & Storage',
    overallLevel: 'intermediate',
    summary: 'Structured, document, analytical, and object-storage systems used across my projects.',
    skills: [
      { name: 'SQL', level: 'advanced' },
      { name: 'PostgreSQL', level: 'intermediate' },
      { name: 'MongoDB', level: 'intermediate' },
      { name: 'ClickHouse', level: 'working' },
      { name: 'DuckDB', level: 'working' },
      { name: 'MinIO', level: 'working' },
      { name: 'BigQuery', level: 'working' },
    ],
  },
  {
    name: 'Data Engineering & Analytics',
    overallLevel: 'advanced',
    summary: 'Data pipelines, transformation, analytics, and operational visibility.',
    skills: [
      { name: 'ETL Pipelines', level: 'advanced' },
      { name: 'Pandas', level: 'advanced' },
      { name: 'NumPy', level: 'intermediate' },
      { name: 'dbt', level: 'working' },
      { name: 'Data Modelling', level: 'intermediate' },
      { name: 'Analytics Dashboards', level: 'intermediate' },
      { name: 'Operational Reporting', level: 'advanced' },
      { name: 'Drift Monitoring', level: 'working' },
    ],
  },
  {
    name: 'Research Data & Semantics',
    overallLevel: 'advanced',
    summary: 'FAIR research data, metadata modelling, semantic technologies, and knowledge representation.',
    skills: [
      { name: 'FAIR Principles', level: 'advanced' },
      { name: 'CARE Principles', level: 'intermediate' },
      { name: 'Metadata Modelling', level: 'advanced' },
      { name: 'RDF / OWL', level: 'intermediate' },
      { name: 'RDFLib', level: 'intermediate' },
      { name: 'SPARQL', level: 'working' },
      { name: 'SHACL', level: 'working' },
      { name: 'Knowledge Graphs', level: 'intermediate' },
      { name: 'Research Data Management', level: 'advanced' },
    ],
  },
  {
    name: 'AI / RAG / Search',
    overallLevel: 'working',
    summary: 'Semantic search, retrieval-augmented generation, embeddings, and LLM-assisted interfaces.',
    skills: [
      { name: 'FAISS', level: 'working' },
      { name: 'LangChain', level: 'working' },
      { name: 'HuggingFace Embeddings', level: 'working' },
      { name: 'LLM-assisted QA', level: 'working' },
      { name: 'Semantic Search', level: 'working' },
      { name: 'RAG Concepts', level: 'working' },
    ],
  },
  {
    name: 'Visualization & UI',
    overallLevel: 'intermediate',
    summary: 'Dashboards, graph visualisation, and user-facing data exploration.',
    skills: [
      { name: 'Streamlit', level: 'advanced' },
      { name: 'Plotly', level: 'intermediate' },
      { name: 'PyVis', level: 'intermediate' },
      { name: 'Grafana', level: 'working' },
      { name: 'Dashboard Design', level: 'intermediate' },
      { name: 'UI Thinking', level: 'intermediate' },
      { name: 'Responsive Design', level: 'intermediate' },
    ],
  },
  {
    name: 'DevOps & Tools',
    overallLevel: 'intermediate',
    summary: 'Reproducible local development, version control, containers, and deployment basics.',
    skills: [
      { name: 'Git', level: 'intermediate' },
      { name: 'GitHub', level: 'intermediate' },
      { name: 'Docker', level: 'intermediate' },
      { name: 'Docker Compose', level: 'intermediate' },
      { name: 'Linux', level: 'working' },
      { name: 'GitHub Actions', level: 'learning' },
      { name: 'CI/CD', level: 'learning' },
      { name: 'Cloud Deployment', level: 'learning' },
    ],
  },
]

export const STRENGTHENING_ITEMS = [
  'TypeScript',
  'Java / Spring Boot',
  'Testing',
  'CI/CD',
  'Cloud Deployment',
  'Authentication & Security',
]
