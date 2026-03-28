# Structured profile data (single source of truth)

This folder holds the website content in **structured JSON** so it can be used for:

- **Schema.org JSON-LD** — Search engines and rich results (see `index.html` `<script type="application/ld+json">`).
- **Validation** — `profile.json` conforms to `profile.schema.json`.
- **Automation** — Scripts or pipelines can generate HTML, PDF, or other formats from this data.

## Files

| File | Purpose |
|------|---------|
| `profile.json` | Canonical profile: person, experience, education, projects, thesis, skills, certifications, references. Edit this to update the site content. |
| `profile.schema.json` | JSON Schema describing the structure of `profile.json`. Use for validation or IDE support. |
| `build-jsonld.js` | Optional: reads `profile.json` and prints Schema.org JSON-LD to stdout (for embedding in `index.html`). Run with Node: `node data/build-jsonld.js`. |

## Keeping JSON-LD in sync

The `index.html` page includes a full Schema.org `@graph` (Person, ItemList for experience/education/projects, ScholarlyArticle for thesis). After editing `profile.json`, you can:

1. **Manual** — Update the `<script type="application/ld+json">` block in `index.html` to match.
2. **Script** — Run `node data/build-jsonld.js` and replace the script block with the output (or pipe into a build step).

## Schema overview

- **person** — name, jobTitle, headline, summary, email, telephone, location, url, sameAs, image, openToWork.
- **experience** — array of `{ role, organization, location, startDate, endDate, description }`.
- **education** — array of `{ degree, institution, location, startDate, endDate, specializations?, thesis? }`.
- **projects** — array of `{ name, date, organization, description, keywords, url }`.
- **thesis** — title, date, institution, supervisors, url, keywords.
- **skills** — top (array), categories (array of { name, items }).
- **certifications** — array of strings.
- **knowsAbout** — array of strings (for Schema.org `knowsAbout`).
- **references** — array of { quote, author, context }.
