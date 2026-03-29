/**
 * Interactive career knowledge graph (Cytoscape.js).
 * Semantic node types: person, phase, education, role, organization, project, thesis, skill, motivation.
 */
(function () {
  var container = document.getElementById('cy-career');
  if (!container || typeof cytoscape === 'undefined') return;

  var panel = document.getElementById('career-graph-panel');
  var elTitle = document.getElementById('cgp-title');
  var elType = document.getElementById('cgp-type');
  var elSummary = document.getElementById('cgp-summary');
  var elLink = document.getElementById('cgp-link');
  var chipWrap = document.querySelector('[data-career-graph-filters]');

  var state = {
    filter: 'all',
    expandedPhases: Object.create(null),
    expandedMotivation: false,
    hoverNeighborhood: null,
    tapNeighborhood: null,
  };

  function node(id, label, nodeType, o) {
    o = o || {};
    return {
      group: 'nodes',
      data: {
        id: id,
        label: label,
        nodeType: nodeType,
        summary: o.summary || '',
        phaseKey: o.phaseKey != null ? o.phaseKey : null,
        detailScope: o.detailScope || null,
        link: o.link || '',
        skillKind: o.skillKind || '',
      },
      classes: o.classes || '',
    };
  }

  function edge(id, source, target, rel) {
    return {
      group: 'edges',
      data: { id: id, source: source, target: target, rel: rel },
    };
  }

  var elements = [
    node('me', 'Tathagata Ghosh', 'person', {
      classes: 'core',
      summary:
        'Research data infrastructure and stewardship: FAIR-aligned systems, ontologies and knowledge graphs (DRACO DataMaster, HZDR), OVGU RDM, MIRACUM, plus supporting software delivery. Use filters and phase nodes to explore each chapter.',
      link: '#about',
    }),

    node('phase_bachelor', 'Bachelor phase', 'phase', {
      classes: 'core',
      phaseKey: 'bachelor',
      summary: 'B.Tech Mechanical Engineering at GITAM (2015–2019, India): internships and trainee roles in QA, apparel operations, construction, plus leadership in the aeromodelling club.',
      link: '#education',
    }),
    node('phase_master', 'Master phase', 'phase', {
      classes: 'core',
      phaseKey: 'master',
      summary:
        'M.Sc. Digital Engineering at OVGU (2021–2025): parallel student roles in healthcare integration (MIRACUM), RDM, RPA/GCP, and HZDR / DRACO DataMaster—plus thesis and OVGU projects.',
      link: '#education',
    }),
    node('phase_current', 'Current phase', 'phase', {
      classes: 'core',
      phaseKey: 'current',
      summary:
        'Freelance full-stack developer at OWIPL from Oct 2024: multi-tenant SaaS for workforce and operations, and AI-assisted document processing.',
      link: '#experience',
    }),

    node('mot_hub', 'Why research data?', 'motivation', {
      classes: 'core',
      summary:
        'Across Brandix and TTEC, data consistently underpinned operations, quality, workforce decisions, and improvement work. That pattern across sectors motivated M.Sc. Digital Engineering and a focus on research data infrastructure, FAIR practice, and semantic systems.',
      link: '#about',
    }),

    node('mot_obs', 'Data in decisions', 'motivation', {
      classes: 'det mot',
      detailScope: 'motivation',
      summary:
        'In apparel operations (Brandix) and in real-time / fraud and workforce contexts (TTEC), metrics, dashboards, and structured information consistently shaped how teams prioritized work and improved processes—not as decoration, but as the basis for action.',
    }),
    node('mot_pattern', 'Pattern across sectors', 'motivation', {
      classes: 'det mot',
      detailScope: 'motivation',
      summary:
        'Although the industries differed, the recurring theme was the same: better data and tooling enabled clearer decisions and faster iteration. That consistency pointed toward building depth in digital engineering rather than staying only in a single domain.',
    }),
    node('mot_msc', 'M.Sc. Digital Engineering', 'motivation', {
      classes: 'det mot',
      detailScope: 'motivation',
      summary:
        'OVGU’s M.Sc. Digital Engineering was the deliberate next step: strengthen engineering fundamentals for data-heavy systems, work across application areas, and contribute early to digitalization in research and product settings.',
      link: '#education',
    }),
    node('mot_projects', 'Curiosity & diverse work', 'motivation', {
      classes: 'det mot',
      detailScope: 'motivation',
      summary:
        'Course and side projects intentionally spanned OCR, recommendations, RPA/GCP, chatbots, and research data platforms—driven by curiosity and a preference for learning by building across problem types.',
      link: '#projects',
    }),

    node('edu_btech', 'B.Tech Mechanical Eng.', 'education', {
      classes: 'det ph-bachelor',
      detailScope: 'bachelor',
      phaseKey: 'bachelor',
      summary: 'Bachelor’s at GITAM: mechanics, materials, operations, statistics—foundation before the pivot into digital engineering.',
      link: '#education',
    }),
    node('edu_msc', 'M.Sc. Digital Eng.', 'education', {
      classes: 'det ph-master',
      detailScope: 'master',
      phaseKey: 'master',
      summary: 'Master’s at OVGU: databases, architecture, DevOps; thesis on DRACO DataMaster with HZDR and OVGU supervision.',
      link: '#education',
    }),

    node('org_gitam', 'GITAM University', 'organization', {
      classes: 'det ph-bachelor',
      detailScope: 'bachelor',
      phaseKey: 'bachelor',
      summary: 'University in Visakhapatnam, India—B.Tech Mechanical Engineering.',
      link: '#education',
    }),
    node('org_tata', 'Tata Motors', 'organization', {
      classes: 'det ph-bachelor',
      detailScope: 'bachelor',
      phaseKey: 'bachelor',
      summary: 'Summer internship in Quality Assurance: process validation for CNC equipment.',
      link: '#experience',
    }),
    node('org_brandix', 'Brandix Apparel', 'organization', {
      classes: 'det ph-bachelor',
      detailScope: 'bachelor',
      phaseKey: 'bachelor',
      summary: 'Executive trainee: Lean, Kanban, Six Sigma, QA, throughput and WIP visibility.',
      link: '#experience',
    }),
    node('org_pooja', 'Pooja Priya Construction', 'organization', {
      classes: 'det ph-bachelor',
      detailScope: 'bachelor',
      phaseKey: 'bachelor',
      summary: 'Trainee mechanical engineer: site execution, coordination, safety, WBS.',
      link: '#experience',
    }),
    node('org_aero', 'GITAM Aeromodelling Club', 'organization', {
      classes: 'det ph-bachelor',
      detailScope: 'bachelor',
      phaseKey: 'bachelor',
      summary: 'Co-founder & president: workshops and club leadership through 2019.',
      link: '#experience',
    }),
    node('org_ttec', 'TTEC', 'organization', {
      classes: 'det ph-bachelor',
      detailScope: 'bachelor',
      phaseKey: 'bachelor',
      summary: 'Real-time analyst and fraud-prevention representative: WFM tools, intraday monitoring, remote coordination.',
      link: '#experience',
    }),

    node('role_tata', 'QA summer intern', 'role', {
      classes: 'det ph-bachelor',
      detailScope: 'bachelor',
      phaseKey: 'bachelor',
      summary: 'Tata Motors — process validation in the QA department (internship).',
      link: '#experience',
    }),
    node('role_brandix', 'Executive trainee', 'role', {
      classes: 'det ph-bachelor',
      detailScope: 'bachelor',
      phaseKey: 'bachelor',
      summary: 'Brandix Apparel Solutions Ltd. — operations and quality improvement.',
      link: '#experience',
    }),
    node('role_pooja', 'Trainee mech. engineer', 'role', {
      classes: 'det ph-bachelor',
      detailScope: 'bachelor',
      phaseKey: 'bachelor',
      summary: 'Pooja Priya Construction — mechanical execution and site coordination.',
      link: '#experience',
    }),
    node('role_aero', 'Co-founder & president', 'role', {
      classes: 'det ph-bachelor',
      detailScope: 'bachelor',
      phaseKey: 'bachelor',
      summary: 'GITAM Aeromodelling Club — leadership and large-scale workshops.',
      link: '#experience',
    }),
    node('role_ttec', 'Analyst · fraud ops', 'role', {
      classes: 'det ph-bachelor',
      detailScope: 'bachelor',
      phaseKey: 'bachelor',
      summary: 'TTEC — real-time and workforce analytics; fraud prevention via chat and email.',
      link: '#experience',
    }),

    node('org_ovgu', 'OVGU', 'organization', {
      classes: 'det ph-master',
      detailScope: 'master',
      phaseKey: 'master',
      summary: 'Otto-von-Guericke Universität Magdeburg — M.Sc. and several student positions.',
      link: '#education',
    }),
    node('org_ummd', 'Univ. Med. Magdeburg', 'organization', {
      classes: 'det ph-master',
      detailScope: 'master',
      phaseKey: 'master',
      summary: 'MIRACUM / Datenintegrationszentrum — FHIR, OMOP, Python ETL, PostgreSQL.',
      link: '#experience',
    }),
    node('org_hzdr', 'HZDR', 'organization', {
      classes: 'det ph-master',
      detailScope: 'master',
      phaseKey: 'master',
      summary: 'Helmholtz-Zentrum Dresden-Rossendorf — student assistant on DRACO DataMaster.',
      link: '#experience',
    }),

    node('role_miracum', 'TM IT (MIRACUM)', 'role', {
      classes: 'det ph-master',
      detailScope: 'master',
      phaseKey: 'master',
      summary: 'Technischer Mitarbeiter IT at Universitätsmedizin Magdeburg.',
      link: '#experience',
    }),
    node('role_rdm', 'WHK Research Data Mgmt', 'role', {
      classes: 'det ph-master',
      detailScope: 'master',
      phaseKey: 'master',
      summary: 'Wissenschaftliche Hilfskraft — DMPs, FAIR/CARE, RDM websites, RDMO/RADAR evaluation.',
      link: '#experience',
    }),
    node('role_rpa', 'Student RPA (GCP)', 'role', {
      classes: 'det ph-master',
      detailScope: 'master',
      phaseKey: 'master',
      summary: 'OVGU — Document AI, Vertex, BigQuery, Composer, Terraform, Cloud Run, Looker Studio.',
      link: '#experience',
    }),
    node('role_hzdr', 'Data sci. & viz. assistant', 'role', {
      classes: 'det ph-master',
      detailScope: 'master',
      phaseKey: 'master',
      summary: 'HZDR — DRACO DataMaster: ontology, RDF/OWL, ETL, MongoDB, MinIO, monitoring.',
      link: '#experience',
    }),

    node('thesis', 'M.Sc. thesis', 'thesis', {
      classes: 'det ph-master',
      detailScope: 'master',
      phaseKey: 'master',
      summary:
        'DRACO DataMaster — metadata, ontologies, and knowledge graphs for laser particle acceleration research. Supervisors: Prof. Bernhard Preim (OVGU), Dr. Oliver Knodel (HZDR).',
      link: '#thesis',
    }),
    node('draco', 'DRACO DataMaster', 'project', {
      classes: 'det ph-master',
      detailScope: 'master',
      phaseKey: 'master',
      summary: 'Flagship research data platform: FAIR alignment, knowledge graph, pipelines, visualization.',
      link: '#thesis',
    }),
    node('proj_ottobot', 'OttoBot', 'project', {
      classes: 'det ph-master',
      detailScope: 'master',
      phaseKey: 'master',
      summary: 'RAG educational chatbot — LangChain, Llama-2, FAISS, Streamlit.',
      link: '#projects',
    }),
    node('proj_ocr', 'OCR slide recommender', 'project', {
      classes: 'det ph-master',
      detailScope: 'master',
      phaseKey: 'master',
      summary: 'OCR + TF-IDF for lecture slide recommendation (SQLValidator context).',
      link: '#projects',
    }),
    node('proj_partner', 'Partner recommender', 'project', {
      classes: 'det ph-master',
      detailScope: 'master',
      phaseKey: 'master',
      summary: 'Big Five + collaborative filtering for course team matching — IEEE WCCCT 2023 paper.',
      link: '#projects',
    }),

    node('org_owipl', 'OWIPL', 'organization', {
      classes: 'det ph-current',
      detailScope: 'current',
      phaseKey: 'current',
      summary: 'Client organization for freelance full-stack work (remote).',
      link: '#experience',
    }),
    node('role_owipl', 'Full-stack (freelance)', 'role', {
      classes: 'det ph-current',
      detailScope: 'current',
      phaseKey: 'current',
      summary: 'Microservices SaaS: React, Node, FastAPI, Flask, MongoDB, Docker Compose, auth, dashboards.',
      link: '#experience',
    }),
    node('proj_saas', 'Multi-tenant SaaS', 'project', {
      classes: 'det ph-current',
      detailScope: 'current',
      phaseKey: 'current',
      summary: 'Workforce and operations platform — RBAC, tenant isolation, workflows, analytics UI.',
      link: '#experience',
    }),
    node('proj_docai', 'AI document pipeline', 'project', {
      classes: 'det ph-current',
      detailScope: 'current',
      phaseKey: 'current',
      summary: 'PaddleOCR and local LLM steps for classification and structured extraction.',
      link: '#experience',
    }),
  ];

  var skillSpecs = [
    ['sk_de', 'Data Engineering', 'technical'],
    ['sk_etl', 'ETL', 'technical'],
    ['sk_py', 'Python', 'technical'],
    ['sk_sql', 'SQL', 'technical'],
    ['sk_kg', 'Knowledge Graphs', 'technical'],
    ['sk_onto', 'Ontologies / RDF / OWL', 'technical'],
    ['sk_gcp', 'GCP / Cloud', 'technical'],
    ['sk_viz', 'Analytics & Visualization', 'technical'],
    ['sk_docker', 'Docker / DevOps', 'technical'],
    ['sk_ocr', 'OCR / Doc AI / LLM', 'technical'],
    ['sk_fs', 'Full-stack / APIs', 'technical'],
    ['sk_coord', 'Project coordination', 'non-technical'],
    ['sk_lead', 'Leadership', 'non-technical'],
    ['sk_stake', 'Stakeholder communication', 'non-technical'],
    ['sk_wfm', 'Workforce / ops monitoring', 'non-technical'],
    ['sk_qa', 'Quality assurance', 'non-technical'],
    ['sk_proc', 'Process improvement', 'non-technical'],
    ['sk_cross', 'Cross-functional collaboration', 'non-technical'],
    ['sk_sys', 'Systems thinking', 'non-technical'],
  ];
  skillSpecs.forEach(function (s) {
    elements.push(
      node(s[0], s[1], 'skill', {
        classes: 'det sk',
        detailScope: 'skills',
        skillKind: s[2],
        summary: s[2] === 'technical' ? 'Technical capability developed across study and work.' : 'Professional and collaboration capability across roles.',
        link: '#skills',
      })
    );
  });

  var eid = 0;
  function E(s, t, r) {
    return edge('e_' + ++eid, s, t, r);
  }

  elements.push(
    E('me', 'phase_bachelor', 'pursued'),
    E('me', 'phase_master', 'pursued'),
    E('me', 'phase_current', 'pursued'),
    E('phase_bachelor', 'phase_master', 'transitionedTo'),
    E('phase_master', 'phase_current', 'transitionedTo'),
    E('me', 'mot_hub', 'relatedTo'),
    E('mot_hub', 'mot_obs', 'ledTo'),
    E('mot_obs', 'mot_pattern', 'ledTo'),
    E('mot_pattern', 'mot_msc', 'motivated'),
    E('mot_msc', 'mot_projects', 'relatedTo'),
    E('mot_obs', 'org_brandix', 'relatedTo'),
    E('mot_obs', 'org_ttec', 'relatedTo'),
    E('mot_msc', 'edu_msc', 'ledTo'),

    E('phase_bachelor', 'edu_btech', 'relatedTo'),
    E('edu_btech', 'org_gitam', 'studiedAt'),
    E('role_tata', 'org_tata', 'workedAt'),
    E('role_brandix', 'org_brandix', 'workedAt'),
    E('role_pooja', 'org_pooja', 'workedAt'),
    E('role_aero', 'org_aero', 'workedAt'),
    E('role_ttec', 'org_ttec', 'workedAt'),
    E('me', 'role_tata', 'workedAs'),
    E('me', 'role_brandix', 'workedAs'),
    E('me', 'role_pooja', 'workedAs'),
    E('me', 'role_aero', 'workedAs'),
    E('me', 'role_ttec', 'workedAs'),

    E('phase_master', 'edu_msc', 'relatedTo'),
    E('edu_msc', 'org_ovgu', 'studiedAt'),
    E('role_miracum', 'org_ummd', 'workedAt'),
    E('role_rdm', 'org_ovgu', 'workedAt'),
    E('role_rpa', 'org_ovgu', 'workedAt'),
    E('role_hzdr', 'org_hzdr', 'workedAt'),
    E('me', 'role_miracum', 'workedAs'),
    E('me', 'role_rdm', 'workedAs'),
    E('me', 'role_rpa', 'workedAs'),
    E('me', 'role_hzdr', 'workedAs'),
    E('role_miracum', 'phase_master', 'overlappedWith'),
    E('role_rdm', 'phase_master', 'overlappedWith'),
    E('role_rpa', 'phase_master', 'overlappedWith'),
    E('role_hzdr', 'phase_master', 'overlappedWith'),

    E('me', 'thesis', 'authored'),
    E('thesis', 'draco', 'relatedTo'),
    E('thesis', 'org_hzdr', 'relatedTo'),
    E('thesis', 'org_ovgu', 'relatedTo'),
    E('role_hzdr', 'draco', 'built'),
    E('me', 'proj_ottobot', 'created'),
    E('me', 'proj_ocr', 'created'),
    E('me', 'proj_partner', 'created'),
    E('proj_ottobot', 'org_ovgu', 'relatedTo'),
    E('proj_ocr', 'org_ovgu', 'relatedTo'),
    E('proj_partner', 'org_ovgu', 'relatedTo'),

    E('me', 'role_owipl', 'workedAs'),
    E('role_owipl', 'org_owipl', 'workedAt'),
    E('role_owipl', 'proj_saas', 'built'),
    E('role_owipl', 'proj_docai', 'built'),
    E('phase_current', 'org_owipl', 'relatedTo'),

    E('sk_de', 'phase_master', 'strengthened'),
    E('sk_etl', 'phase_master', 'strengthened'),
    E('sk_py', 'phase_master', 'strengthened'),
    E('sk_sql', 'phase_master', 'strengthened'),
    E('sk_kg', 'phase_master', 'strengthened'),
    E('sk_onto', 'phase_master', 'strengthened'),
    E('sk_gcp', 'phase_master', 'strengthened'),
    E('sk_viz', 'phase_master', 'strengthened'),
    E('sk_docker', 'phase_master', 'strengthened'),
    E('sk_ocr', 'phase_master', 'strengthened'),
    E('sk_fs', 'phase_current', 'strengthened'),
    E('sk_ocr', 'phase_current', 'usedIn'),
    E('sk_fs', 'phase_current', 'usedIn'),

    E('sk_coord', 'phase_bachelor', 'strengthened'),
    E('sk_lead', 'phase_bachelor', 'strengthened'),
    E('sk_stake', 'phase_bachelor', 'strengthened'),
    E('sk_wfm', 'phase_bachelor', 'strengthened'),
    E('sk_qa', 'phase_bachelor', 'strengthened'),
    E('sk_proc', 'phase_bachelor', 'strengthened'),
    E('sk_cross', 'phase_bachelor', 'strengthened'),
    E('sk_sys', 'phase_master', 'strengthened'),
    E('sk_cross', 'phase_master', 'strengthened'),
    E('sk_stake', 'phase_current', 'strengthened')
  );

  skillSpecs.forEach(function (s) {
    elements.push(E('me', s[0], 'relatedTo'));
  });

  function fixDuplicateEdges() {
    var seen = Object.create(null);
    return elements.filter(function (el) {
      if (el.group !== 'edges') return true;
      var d = el.data;
      var key = d.source + '|' + d.target + '|' + d.rel;
      if (seen[key]) return false;
      seen[key] = true;
      return true;
    });
  }

  elements = fixDuplicateEdges();

  function nodeMatchesFilter(n) {
    var f = state.filter;
    if (f === 'all') return true;
    if (n.id() === 'me') return true;
    if (f === 'motivation') return n.data('nodeType') === 'motivation';
    if (f === 'skills') return n.data('nodeType') === 'skill';
    var pk = n.data('phaseKey');
    if (pk === f) return true;
    if (n.data('nodeType') === 'phase' && n.data('phaseKey') === f) return true;
    if (f === 'bachelor' && n.data('detailScope') === 'bachelor') return true;
    if (f === 'master' && n.data('detailScope') === 'master') return true;
    if (f === 'current' && n.data('detailScope') === 'current') return true;
    return false;
  }

  function isDetailNode(n) {
    return n.hasClass('det');
  }

  function shouldShowNode(n) {
    if (n.hasClass('core')) {
      if (state.filter === 'skills' || state.filter === 'motivation') {
        var nt = n.data('nodeType');
        if (nt === 'phase') return false;
      }
      return nodeMatchesFilter(n);
    }
    if (!isDetailNode(n)) return true;

    var scope = n.data('detailScope');
    var pk = n.data('phaseKey');

    if (state.filter === 'skills') return scope === 'skills';
    if (state.filter === 'motivation') {
      if (scope === 'motivation') return true;
      return false;
    }
    if (state.filter === 'bachelor') return scope === 'bachelor';
    if (state.filter === 'master') return scope === 'master';
    if (state.filter === 'current') return scope === 'current';

    if (state.filter === 'all') {
      if (scope === 'motivation') return state.expandedMotivation;
      if (scope === 'skills') return false;
      if (state.expandedMotivation && (n.id() === 'org_brandix' || n.id() === 'org_ttec')) return true;
      if (scope === 'bachelor') return !!state.expandedPhases.bachelor;
      if (scope === 'master') return !!state.expandedPhases.master;
      if (scope === 'current') return !!state.expandedPhases.current;
    }
    return false;
  }

  function applyVisibility(cy) {
    cy.batch(function () {
      cy.nodes().forEach(function (n) {
        var show = shouldShowNode(n);
        n.style('display', show ? 'element' : 'none');
      });
      cy.edges().forEach(function (e) {
        var s = e.source();
        var t = e.target();
        var ok = s.style('display') !== 'none' && t.style('display') !== 'none';
        e.style('display', ok ? 'element' : 'none');
      });
    });
  }

  function clearHighlight(cy) {
    state.tapNeighborhood = null;
    cy.elements().removeClass('nh-tap nh-dim');
    cy.edges().removeClass('eh-tap');
  }

  function setNeighborHighlight(cy, root, mode) {
    var cls = mode === 'tap' ? 'nh-tap' : 'nh-hover';
    cy.elements().removeClass(cls);
    if (mode === 'tap') cy.edges().removeClass('eh-tap');
    if (!root || !root.isNode()) return;
    var nb = root.closedNeighborhood();
    nb.nodes().addClass(cls);
    nb.edges().addClass(mode === 'tap' ? 'eh-tap' : '');
    if (mode === 'hover') state.hoverNeighborhood = nb;
  }

  function runLayout(cy, fit) {
    var lay = cy.layout({
      name: 'cose',
      animate: true,
      animationDuration: 280,
      randomize: false,
      nodeRepulsion: 4500,
      idealEdgeLength: 90,
      componentSpacing: 65,
      nestingFactor: 0.8,
      gravity: 0.25,
    });
    lay.one('layoutstop', function () {
      if (fit !== false) cy.fit(undefined, 48);
    });
    lay.run();
  }

  function showPanelForNode(n) {
    if (!panel) return;
    panel.hidden = false;
    elTitle.textContent = n.data('label');
    elType.textContent = n.data('nodeType') || 'node';
    elSummary.textContent = n.data('summary') || '';
    var href = n.data('link');
    if (href) {
      elLink.href = href;
      elLink.hidden = false;
    } else {
      elLink.hidden = true;
    }
  }

  function resetPanel() {
    if (!panel) return;
    elTitle.textContent = 'Career graph';
    elType.textContent = 'Interactive';
    elSummary.textContent =
      'Pan and zoom the canvas. Click a phase to expand that era; tap “Why research data?” to unpack the motivation thread. Filter chips focus the view. Click empty space to clear highlights.';
    elLink.hidden = true;
  }

  var cy = cytoscape({
    container: container,
    elements: elements,
    wheelSensitivity: 0.2,
    minZoom: 0.12,
    maxZoom: 2.4,
    style: cytoscape
      .stylesheet()
      .selector('node')
      .style({
        label: 'data(label)',
        'text-valign': 'center',
        'text-halign': 'center',
        'font-family': 'JetBrains Mono, ui-monospace, monospace',
        'font-size': '9px',
        color: '#eceae6',
        'text-wrap': 'wrap',
        'text-max-width': '100px',
        width: 'label',
        height: 'label',
        padding: '10px',
        'border-width': 2,
        'text-outline-width': 3,
        'text-outline-color': '#08090c',
        'min-zoomed-font-size': 5,
      })
      .selector('node[nodeType = "person"]')
      .style({
        'background-color': '#0d9488',
        'border-color': '#5eead4',
        shape: 'ellipse',
        width: 44,
        height: 44,
        'font-size': '10px',
        'font-weight': 'bold',
        'text-max-width': '120px',
      })
      .selector('node[nodeType = "phase"]')
      .style({
        'background-color': 'rgba(124, 58, 237, 0.25)',
        'border-color': '#a78bfa',
        shape: 'roundrectangle',
        'border-width': 2,
        width: 'label',
        height: 'label',
        padding: '12px',
      })
      .selector('node[nodeType = "education"]')
      .style({
        'background-color': 'rgba(3, 105, 161, 0.55)',
        'border-color': '#38bdf8',
        shape: 'roundrectangle',
      })
      .selector('node[nodeType = "organization"]')
      .style({
        'background-color': 'rgba(124, 58, 237, 0.4)',
        'border-color': '#c4b5fd',
        shape: 'roundrectangle',
      })
      .selector('node[nodeType = "role"]')
      .style({
        'background-color': 'rgba(30, 41, 59, 0.95)',
        'border-color': 'rgba(148, 163, 184, 0.5)',
        shape: 'ellipse',
      })
      .selector('node[nodeType = "project"]')
      .style({
        'background-color': 'rgba(19, 78, 74, 0.9)',
        'border-color': '#2dd4bf',
        shape: 'roundrectangle',
      })
      .selector('node[nodeType = "thesis"]')
      .style({
        'background-color': 'rgba(217, 119, 6, 0.55)',
        'border-color': '#fbbf24',
        shape: 'diamond',
        width: 38,
        height: 38,
      })
      .selector('node[nodeType = "skill"]')
      .style({
        'background-color': 'rgba(51, 65, 85, 0.95)',
        'border-color': 'rgba(148, 163, 184, 0.4)',
        shape: 'roundrectangle',
        'font-size': '8px',
        padding: '8px',
      })
      .selector('node[nodeType = "skill"][skillKind = "non-technical"]')
      .style({
        'border-color': 'rgba(20, 184, 166, 0.35)',
        'background-color': 'rgba(30, 41, 59, 0.9)',
      })
      .selector('node[nodeType = "motivation"]')
      .style({
        'background-color': 'rgba(190, 24, 93, 0.2)',
        'border-color': 'rgba(244, 114, 182, 0.65)',
        shape: 'roundrectangle',
      })
      .selector('node.nh-dim')
      .style({
        opacity: 0.22,
      })
      .selector('node.nh-tap')
      .style({
        'border-width': 3,
        opacity: 1,
      })
      .selector('node.nh-hover')
      .style({
        'border-width': 3,
        'border-color': '#e2e8f0',
        opacity: 1,
      })
      .selector('node.nh-dim.nh-hover')
      .style({
        opacity: 0.55,
      })
      .selector('edge')
      .style({
        'curve-style': 'bezier',
        'target-arrow-shape': 'triangle',
        'arrow-scale': 0.65,
        'line-color': 'rgba(139, 92, 246, 0.45)',
        width: 1.5,
        'target-arrow-color': 'rgba(139, 92, 246, 0.55)',
        opacity: 0.55,
        'line-cap': 'round',
      })
      .selector('edge.eh-tap')
      .style({
        'line-color': 'rgba(20, 184, 166, 0.85)',
        'target-arrow-color': 'rgba(20, 184, 166, 0.9)',
        width: 2.5,
        opacity: 0.95,
        label: 'data(rel)',
        'font-size': '8px',
        color: '#a7f3d0',
        'text-rotation': 'autorotate',
        'text-margin-y': '-10px',
        'text-outline-width': 2,
        'text-outline-color': '#08090c',
      })
      .selector('node:selected')
      .style({
        'border-width': 3,
        'border-color': '#f0f9ff',
      }),
  });

  applyVisibility(cy);
  runLayout(cy, true);
  resetPanel();

  cy.on('tap', function (evt) {
    if (evt.target === cy) {
      clearHighlight(cy);
      resetPanel();
      cy.nodes().unselect();
    }
  });

  cy.on('tap', 'node', function (evt) {
    var n = evt.target;
    var nt = n.data('nodeType');
    if (nt === 'phase') {
      var key = n.data('phaseKey');
      if (key && state.filter === 'all') {
        state.expandedPhases[key] = !state.expandedPhases[key];
        applyVisibility(cy);
        runLayout(cy, true);
      }
    }
    if (n.id() === 'mot_hub' && state.filter === 'all') {
      state.expandedMotivation = !state.expandedMotivation;
      applyVisibility(cy);
      runLayout(cy, true);
    }
    clearHighlight(cy);
    n.select();
    setNeighborHighlight(cy, n, 'tap');
    cy.nodes().not(n.closedNeighborhood().nodes()).addClass('nh-dim');
    showPanelForNode(n);
    state.tapNeighborhood = n.closedNeighborhood();
  });

  cy.on('mouseover', 'node', function (evt) {
    var n = evt.target;
    if (state.tapNeighborhood && state.tapNeighborhood.contains(n)) return;
    n.addClass('nh-hover');
    n.neighborhood('node').addClass('nh-hover');
  });

  cy.on('mouseout', 'node', function () {
    cy.nodes().removeClass('nh-hover');
  });

  document.querySelectorAll('[data-cy-zoom]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var z = btn.getAttribute('data-cy-zoom');
      if (z === 'in') cy.zoom(cy.zoom() * 1.25);
      else if (z === 'out') cy.zoom(cy.zoom() * 0.8);
      else if (z === 'fit') {
        cy.fit(undefined, 48);
        clearHighlight(cy);
        resetPanel();
        cy.nodes().unselect();
      }
    });
  });

  if (chipWrap) {
    chipWrap.querySelectorAll('.career-graph__chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        var f = chip.getAttribute('data-filter') || 'all';
        state.filter = f;
        state.expandedPhases = Object.create(null);
        state.expandedMotivation = false;
        chipWrap.querySelectorAll('.career-graph__chip').forEach(function (c) {
          var on = c.getAttribute('data-filter') === f;
          c.classList.toggle('is-active', on);
          c.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        applyVisibility(cy);
        runLayout(cy, true);
        clearHighlight(cy);
        resetPanel();
        cy.nodes().unselect();
      });
    });
  }

  function resizeCy() {
    cy.resize();
    cy.fit(undefined, 48);
  }

  window.addEventListener('resize', function () {
    cy.resize();
  });

  var po = container.closest('.reveal-on-scroll');
  if (po && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            resizeCy();
            io.disconnect();
          }
        });
      },
      { threshold: 0.05 }
    );
    io.observe(po);
  }
})();
