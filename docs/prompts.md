# Prompts Log

A chronological record of prompts used to build and evolve this project. Add a new entry here whenever a significant prompt is used with Claude Code.

---

## 2026-02-20 — Content edits across 4 components

**Prompt:**
> Implement the following plan: Content edits across 4 components

**Changes:**
- Hero: added "area" to end of subheadline ("…Chester County area.")
- About: removed " by Matt" from founding sentence
- ServiceArea: truncated coverage paragraph to "We proudly serve homeowners across the Philadelphia Main Line."
- Contact: updated email to matt@vflandscapedesign.com (href + display text + error message); made phone field required (label shows *, added `required` attribute)

---

## 2026-02-19 — Initial site build + docs

**Prompt:**
> Implement the following plan:
> # Plan: vflandscapedesign — Full Site Build + Docs
>
> Building a complete Astro + Tailwind single-page marketing website for Matt's landscaping business
> (domain: vflandscapedesign.com, email: info@vflandscapedesign.com) from a blank repo. The user
> wants everything documented in a /docs folder as it's built, plus a comprehensive README.md.

**What was built:**
- Full project scaffold: `package.json`, `astro.config.mjs`, `tailwind.config.mjs`, `tsconfig.json`, `.gitignore`, `.env.example`, `vercel.json`, `public/favicon.svg`
- `src/layouts/Layout.astro` — HTML shell with Google Fonts, SEO meta, global CSS
- 7 components: `Nav.astro`, `Hero.astro`, `Services.astro`, `About.astro`, `ServiceArea.astro`, `Contact.astro`, `Footer.astro`
- `src/pages/index.astro` — assembles all components
- 7 docs files: `architecture.md`, `design-system.md`, `components.md`, `forms.md`, `deployment.md`, `email.md`, `content.md`
- `README.md` — dev setup, services table, placeholder checklist
- Build verified: `astro build` → 1 page, 0 errors

---

## 2026-02-19 — Docs audit and update

**Prompt:**
> just make sure all the docs files are up to date then I will stop working on this for now.

**What was changed:**
- `docs/architecture.md` — updated Astro version 4.x → 5.x, added @vercel/analytics and @vercel/speed-insights to tech stack table, added prompts.md to file tree
- `docs/deployment.md` — replaced "Vercel Analytics (optional)" stub with accurate status: installed, enabled, dashboard URL noted
- `docs/components.md` — added note to Layout.astro section about Analytics and SpeedInsights components

---

## 2026-02-19 — Add Vercel Analytics + Speed Insights

**Prompt:**
> Implement the following plan: # Plan: Add Vercel Analytics + Speed Insights

**What was changed:**
- Installed `@vercel/analytics` and `@vercel/speed-insights` (2 packages, 0 vulnerabilities)
- Updated `src/layouts/Layout.astro`: added default imports for `Analytics` and `SpeedInsights`, added both components just before `</body>`
- Note: packages export default (not named) — corrected import syntax from `{ Analytics }` to default import
- Build verified: `astro build` → 1 page, 0 errors

---

## 2026-02-19 — Prompts log + CLAUDE.md update

**Prompt:**
> Can you create a prompts file and keep that updated as well. add that to claude.md to keep prompts file up to date.

**What was built:**
- `docs/prompts.md` — this file; chronological log of all project prompts
- `CLAUDE.md` — added instruction #11 to keep `docs/prompts.md` updated after each session

---

## 2026-02-20 — Content and image updates

**Prompts:**
> update the phone number to 610 930 3462
> remove the stats section with 15 years and number of properties
> lets use a flower bed with some nice rocks and landscaping in a suburban environment from unsplash for the about hero and the OG
> how about this one here https://unsplash.com/photos/a-brick-walkway-leads-to-a-lush-green-yard-HLjRqDhs76c
> oh no, i liked the scoop of dirt for about. just the other 2

**What was changed:**
- `Contact.astro` — updated phone number to (610) 930-3462 (href and display text)
- `About.astro` — removed placeholder stats block (15+ years experience, 200+ properties transformed)
- `Hero.astro` — updated background image to Unsplash `photo-1706267992405` (brick walkway / lush green yard)
- `Layout.astro` — updated OG image to same photo, cropped 1200×630 for social sharing; no longer references local `/og-image.jpg`
- `About.astro` — hero image kept as original `photo-1416879595882` (restored after brief swap)

---

## 2026-12-03 — SEO foundation, local search experiment, case study

**Prompts:**
> Can you do a full SEO treatment on the site ... look at his head and schema and all the goodies.
> let's do a hard push into the google local search space
> make this an official SEO experiment as well. baseline it. and a case study
> let's get her verified in search console too

**What was changed (branch `seo/foundation`):**
- `astro.config.mjs` — `site` set to the www host; `@astrojs/sitemap` added
- `public/robots.txt`, `public/og.jpg` (1200×630) added
- `src/data/business.ts` — name, phone, email, towns, counties and services in one place
- `src/layouts/Layout.astro` — canonical and `og:url` fixed to www; new title and description; `HomeAndConstructionBusiness` + `WebSite` JSON-LD; fuller Open Graph tags
- `About.astro` names Matt McWeeny; `ServiceArea.astro` lists every town in the copy and as a real list; `Footer.astro` carries phone and service area
- `docs/seo/experiments/2026-12-local-search-foundation.md` (baseline) and `docs/seo/case-study.md` (draft)
- Search Console domain property added and verified by DNS TXT (2026-12-03)

## 2026-12-15: Multi-page site from Matt's "VFLD Website Map"

**Prompt:** "pull the repo and build here. go ahead and do this in a branch. can you make comments on his doc? if you can just ask the questions on the doc with @ his name"

**Changed:**
- Rebuilt the single page as seven pages from Matt's doc: Home, Landscape Design, Plantings, Stonework, Our Philosophy, Our Work, Book a Consultation, plus a noindex 404.
- New header: "Call or text 610-930-3462" with call and text links, six-item nav with Book a Consultation as a button.
- Titles and meta descriptions use Matt's SEO checklist verbatim; one H1 per page.
- Schema: the business node now lists his three service groups; inner pages add BreadcrumbList, and the three service pages add a Service node.
- URLs have no trailing slash (`/plantings`): `trailingSlash: 'never'`, file build format, Vercel `cleanUrls`.
- Our Work uses the two existing photos until Matt sends project photos; the timeline is a simple fall / winter / spring graphic.
- Eight questions left as comments on Matt's doc (title, lawn care and irrigation, towns, photos, form fields, timeline graphic, logo, Garden Notes).

## 2026-12-15: Matt's logo

**Prompt:** "i just droped the logo." (then: "add a comment to the doc when it's done.")

**Changed:** Matt's logo (transparent PNG, cropped) is in the header (taller header to fit it) and the footer, which is now light so the dark-green lettering shows. `public/logo.webp` for the page, `public/logo.png` for the `logo` field in the business schema.
