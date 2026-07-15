export const RESEARCH_IDEAS = [
  {
    id: 'labmemory',
    title: 'Invisible FAIR / LabMemory AI',
    tagline: 'Turning everyday research activity into living FAIR documentation.',
    origin: 'This idea came from my experience with research data workflows where valuable knowledge was scattered across notes, logs, scripts, Git commits, reports, metadata, and people\'s memory. I saw that FAIR documentation often becomes an extra task, so important context disappears before it can be reused.',
    problem: 'Researchers generate decisions, assumptions, parameter changes, failed attempts, provenance links, and collaboration knowledge every day. But this knowledge is often not captured in structured documentation, creating documentation debt and making data harder to understand, reproduce, and reuse.',
    idea: 'Build an ambient research-memory system that uses NLP and knowledge graphs to capture FAIR-relevant context from everyday research artifacts, then lets researchers validate and correct it through lightweight prompts instead of long metadata forms.',
    systemConcept: 'Research Artifacts → NLP Extraction → Living Knowledge Graph → Documentation Debt Detection → Human Validation → Graph-grounded Assistant',
    techStack: ['Python', 'FastAPI', 'spaCy/SciSpacy', 'Transformer models', 'RDFLib', 'OWL', 'PROV-O', 'DCAT', 'JSON-LD', 'RO-Crate concepts', 'SPARQL', 'SHACL', 'GraphDB/Jena Fuseki', 'React or Streamlit'],
    demonstrates: 'This idea connects my work in FAIR research data, metadata modelling, knowledge graphs, documentation, and user-facing research software.',
    relatedProjectIds: ['draco', 'papergraph', 'kgllmqa'],
    relatedLabels: ['DRACO DataMaster', 'PaperGraph AI', 'Knowledge Graph LLM QA', 'FAIR Score Calculator concept'],
    status: 'Research concept / future prototype',
  },
  {
    id: 'schema-memory',
    title: 'Self-Diagnosing Schema Memory',
    tagline: 'Helping AI agents reuse experience without blindly repeating the past.',
    origin: 'This idea came from my work with knowledge graphs and structured research workflows. I started thinking about a similar problem in AI agents: storing more memory is not enough if the system cannot decide what is transferable, what is outdated, and what is unsafe to reuse.',
    problem: 'LLM agents can store long histories, notes, and retrieved memories, but they may reuse old experiences incorrectly. Similar-looking tasks may have different structures, constraints, or risks. This can cause negative transfer, stale reasoning, or repeated mistakes.',
    idea: 'Build a neuro-symbolic memory system that separates concrete episodes from reusable schemas. The system should detect memory debt: missing schema slots, contradictions, stale relations, weak provenance, and poor applicability before acting.',
    systemConcept: 'Episodes → Semantic Memory → Schema Memory → Meta-memory → Memory Debt Diagnosis → Applicability-aware Reasoning',
    techStack: ['Python', 'Graph representation', 'RDF/OWL-style schemas', 'LLM agents', 'Contrastive learning', 'Vector retrieval', 'Graph retrieval', 'RL or preference optimization', 'Memory evaluation benchmarks'],
    demonstrates: 'This idea connects my knowledge graph background with AI memory, reasoning, interpretability, and long-tail generalization.',
    relatedProjectIds: ['kgllmqa', 'papergraph', 'draco', 'semopskg'],
    relatedLabels: ['Knowledge Graph LLM QA', 'PaperGraph AI', 'DRACO DataMaster', 'SemOpsKG'],
    status: 'Research concept / future prototype',
  },
]

export const PROJECT_IDEA_CONNECTIONS = {
  draco: {
    ideas: ['Invisible FAIR / LabMemory AI'],
    note: null,
  },
  papergraph: {
    ideas: ['Invisible FAIR / LabMemory AI', 'Self-Diagnosing Schema Memory'],
    note: null,
  },
  kgllmqa: {
    ideas: ['Self-Diagnosing Schema Memory', 'Invisible FAIR / LabMemory AI'],
    note: null,
  },
  semopskg: {
    ideas: ['Self-Diagnosing Schema Memory'],
    note: null,
  },
  streampulse: {
    ideas: [],
    note: 'Data-to-interface systems and operational intelligence.',
  },
  oceantwin: {
    ideas: [],
    note: 'Data-to-interface systems and decision support.',
  },
}

export function getConnectedIdeas(projectId) {
  const connection = PROJECT_IDEA_CONNECTIONS[projectId]
  if (!connection) {
    return {
      ideas: [],
      note: 'This project supports my broader direction of turning complex data systems into usable software.',
    }
  }
  return connection
}
