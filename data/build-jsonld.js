#!/usr/bin/env node
/**
 * Reads data/profile.json and outputs Schema.org JSON-LD (@graph) to stdout.
 * Use to regenerate the <script type="application/ld+json"> block in index.html.
 * Run: node data/build-jsonld.js
 * To write the output into index.html: node data/inject-jsonld.js
 */

const fs = require("fs");
const path = require("path");

const profilePath = path.join(__dirname, "profile.json");
const profile = JSON.parse(fs.readFileSync(profilePath, "utf8"));

const person = profile.person;
const experience = profile.experience || [];
const education = profile.education || [];
const projects = profile.projects || [];
const thesis = profile.thesis || {};
const knowsAbout = profile.knowsAbout || [];
const certifications = profile.certifications || [];

function projectDescription(p) {
  if (p.problem && p.solution) {
    const parts = [`Problem: ${p.problem}`, `Solution: ${p.solution}`];
    if (p.outcome) parts.push(`Outcome: ${p.outcome}`);
    return parts.join(" ");
  }
  return p.description || "";
}

function projectDateCreated(p) {
  const d = p.date || "";
  const first = d.split("–")[0]?.trim() || d.split("-")[0]?.trim() || d;
  return first || undefined;
}

const graph = [
  {
    "@type": "Person",
    "@id": "#person",
    name: person.name,
    jobTitle: person.jobTitle,
    description: person.summary,
    email: Array.isArray(person.email) ? person.email[0] : person.email,
    telephone: person.telephone,
    url: person.url,
    sameAs: person.sameAs || [],
    image: person.image,
    address: person.location
      ? {
          "@type": "PostalAddress",
          addressLocality: person.location.addressLocality,
          addressRegion: person.location.addressRegion,
          addressCountry: person.location.addressCountry,
        }
      : undefined,
    alumniOf: (education || []).slice(0, 2).map((e) => ({
      "@type": "CollegeOrUniversity",
      name: e.institution,
      address: {
        "@type": "PostalAddress",
        addressLocality: e.location?.split(",")[0]?.trim() || "",
        addressCountry: e.location?.includes("Germany") ? "DE" : "IN",
      },
    })),
    knowsAbout: knowsAbout,
    hasCredential: (certifications || []).map((name) => ({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "professional certification",
      name,
    })),
    mainEntityOfPage: {
      "@type": "ProfilePage",
      description:
        "Professional profile and resume of " +
        person.name +
        ", " +
        person.jobTitle +
        ".",
    },
  },
  {
    "@type": "ItemList",
    name: "Work Experience",
    description: "Professional experience timeline",
    itemListElement: experience.map((exp, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Role",
        roleName: exp.role,
        startDate: exp.startDate,
        endDate: exp.endDate || undefined,
        description: exp.description,
        worksFor: { "@type": "Organization", name: exp.organization },
      },
    })),
  },
  {
    "@type": "ItemList",
    name: "Education",
    itemListElement: education.map((e, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: e.degree,
        startDate: e.startDate,
        endDate: e.endDate,
        recognizedBy: { "@type": "CollegeOrUniversity", name: e.institution },
      },
    })),
  },
  {
    "@type": "ItemList",
    name: "Projects",
    itemListElement: projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CreativeWork",
        name: p.name,
        dateCreated: projectDateCreated(p),
        description: projectDescription(p),
        keywords: Array.isArray(p.keywords) ? p.keywords.join(", ") : p.keywords,
      },
    })),
  },
];

if (thesis.title) {
  const kw = Array.isArray(thesis.keywords) ? thesis.keywords.join(", ") : thesis.keywords;
  graph.push({
    "@type": "ScholarlyArticle",
    name: thesis.title,
    dateCreated: thesis.date,
    author: { "@id": "#person" },
    description:
      thesis.scholarlyDescription ||
      "FAIR-compliant research data infrastructure and knowledge graph for DRACO laser experiment.",
    keywords: kw,
  });
}

const output = {
  "@context": "https://schema.org",
  "@graph": graph,
};

console.log(JSON.stringify(output, null, 2));
