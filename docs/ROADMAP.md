# BinGoJob – Development Roadmap

## Phase 1 – Project setup & architecture ✅
- Next.js 15 + TypeScript + Tailwind + shadcn/ui scaffold
- Brand design tokens (navy/orange palette) in `globals.css` / `tailwind.config.ts`
- Prisma schema proposal (`prisma/schema.prisma`)
- `.env.example`, folder structure, architecture docs
- `/api/health` endpoint, git init

## Phase 2 – Design system & homepage ✅
- Header (logo, Registrieren, Login, hamburger)
- Hero (navy bg, business photo, headline + orange subtitle)
- Search card: keyword / location+PLZ / radius (5–100 km, Deutschlandweit)
- Quick filters (Vollzeit, Teilzeit, Homeoffice, Minijob) as chips
- "Beliebte Branchen" category cards (10 categories w/ icons + counts)
- "Aktuelle Top-Jobs" job cards (logo, title, meta, badge, bookmark)
- Employer banner + CTA "Jetzt Jobanzeige schalten"
- Mobile bottom nav (Start, Jobs, Unternehmen, Ratgeber, Kontakt)
- Footer (logo, Hexfox.media line, Impressum/Datenschutz)
- shadcn/ui primitives needed: button, input, select, badge, card, sheet

## Phase 3 – Job search & detail ✅ (+ Talentpool differentiator)
- `/jobs` with filters (keyword, Ort, Umkreis, Kategorie, Arbeitszeit,
  Homeoffice), sorting, pagination — demo data, clearly marked
- `/jobs/[slug]` SSG detail page + similar jobs + JobPosting JSON-LD
- `/talente` — reverse marketplace: anonymized talent profiles with
  skills, certificates count, availability; "Profil anfragen" flow;
  privacy notice (full profiles only for verified employers)
- Schema: `Credential` model (certificates/proofs), `ProfileVisibility`
  (PRIVATE/ANONYMOUS/PUBLIC), FileKind.CERTIFICATE
- Homepage: "Für Jobsuchende" banner (get found vs. search)

## Phase 4 – Auth & registration
- Auth.js credentials provider, JWT sessions
- Seeker + employer registration flows, e-mail verification, password reset
- Middleware route protection, RBAC helpers

## Phase 5 – Job seeker dashboard
- Profile, CV upload (S3), skills, experience, education
- Saved jobs, application history, account deletion

## Phase 6 – Employer dashboard
- Company profile + verification workflow, job CRUD

## Phase 7 – Application management
- Internal apply flow, status pipeline, e-mail notifications

## Phase 8 – Admin dashboard
- Users/employers/jobs moderation, verification queue, stats, settings

## Phase 9 – Security, SEO & testing
- Rate limiting, GDPR consent flow, sitemap, robots.txt, OG tags,
  structured data, accessibility pass, tests

## Open questions for owner
1. PostgreSQL hosting: local Docker for dev? Managed instance for prod?
2. S3 provider: Hetzner Object Storage, AWS S3, Cloudflare R2, …?
3. SMTP provider for transactional mail?
4. Real operator/legal details for Impressum/Datenschutz (currently placeholders)
5. Final logo as transparent PNG/SVG (current file is a JPG on navy)
