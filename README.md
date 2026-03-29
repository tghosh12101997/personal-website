# Tathagata Ghosh — Personal Website

A professional, resume-based personal website for Research Software & Data Engineering. Single-page layout with About, Experience, Projects, Education, Skills, References, and Contact.

## Run locally

Open `index.html` in your browser, or use a simple local server:

```bash
# Python 3
python -m http.server 8000

# Node (npx)
npx serve .
```

Then visit `http://localhost:8000`.

## Customize

- **Resume** — The "Download CV" button and nav link point to `Tathagata_Ghosh_Resume.pdf` in the site root. Source: `resume/Tathagata_Ghosh_Resume.html` + `resume/resume-print.css`. Regenerate the PDF with `resume/generate-pdf.ps1` (Chrome required) or print the HTML to PDF — see `resume/README.md`.
- **Contact** — Email, phone, and LinkedIn are in the Contact section; add your GitHub URL when ready.
- **Copy** — All sections are filled from your resume; edit `index.html` to tweak wording or add roles/projects.
- **Colors** — Accent and theme variables are at the top of `styles.css` (teal accent by default).

## Data / schema (data-engineer template)

The site uses **structured data** as the single source of truth:

- **`data/profile.json`** — Canonical profile (person, experience, education, projects, thesis, skills, certifications, references). Edit this to update content; the page also has the same info in HTML for display.
- **`data/profile.schema.json`** — JSON Schema for `profile.json` (validation, IDE support).
- **`data/build-jsonld.js`** — Reads `profile.json` and outputs Schema.org JSON-LD; run `node data/build-jsonld.js` to regenerate the structured data block for `index.html`.

The **Schema.org JSON-LD** in `index.html` (one `@graph` with Person, ItemList for experience/education/projects, ScholarlyArticle for thesis) is aligned with this schema so search engines and rich results get full structured data.

## Files

- `index.html` — Structure and content; includes full JSON-LD `@graph` for SEO
- `data/profile.json` — Canonical profile data (single source of truth)
- `data/profile.schema.json` — JSON Schema for profile
- `styles.css` — Layout, timeline, cards, and responsive styling
- `script.js` — Menu toggle and scroll fade-in
