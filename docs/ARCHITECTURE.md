# BinGoJob – Architecture

Independent German job portal owned by Hexfox.media, running at **bingowork.de**.
Standalone Next.js application — **no WordPress** in the current phase.

## Stack

| Layer      | Choice                                        |
| ---------- | --------------------------------------------- |
| Framework  | Next.js 15 (App Router, RSC)                  |
| Language   | TypeScript (strict)                           |
| Styling    | Tailwind CSS 3 + shadcn/ui + Lucide icons     |
| Database   | PostgreSQL + Prisma ORM                       |
| Auth       | Auth.js v5 (`next-auth@beta`), JWT sessions   |
| Storage    | S3-compatible (private buckets, signed URLs)  |
| Email      | Transactional SMTP                            |
| Validation | Zod (server-side, on every mutation)          |

## Folder structure

```
src/
  app/                    # App Router pages & API routes
    (marketing)/          # homepage, jobs, companies, ratgeber, kontakt, legal
    (auth)/               # login, register, password reset, verify
    (seeker)/             # job seeker dashboard, profile, saved jobs, applications
    (employer)/           # employer dashboard, company, job management, applicants
    (admin)/              # admin dashboard
    api/                  # REST API (see below)
  components/
    ui/                   # shadcn/ui primitives
    layout/               # header, footer, mobile bottom-nav
    home/                 # homepage sections
  lib/
    auth/                 # Auth.js config, RBAC helpers (server-enforced)
    db/                   # prisma client singleton
    storage/              # S3 abstraction: put, get, signedUrl, delete
    email/                # transactional mail templates + sender
    validation/           # zod schemas shared by forms & API
    utils.ts
  types/
prisma/
  schema.prisma           # see proposal
  migrations/
docs/
  design/                 # reference screenshots (do not publish)
public/assets/            # logo, hero imagery
```

## Boundaries & conventions

- **Server-side authorization everywhere.** Frontend role checks are only for UX;
  every server action / API route re-checks `session.user.role` and resource
  ownership (`lib/auth`).
- **Data access via service functions** in `lib/` — no Prisma calls inside
  components; keeps business logic separate from UI (and portable for the
  future WordPress phase).
- **Files**: uploads go to S3 via `lib/storage`. CVs are stored under
  non-public keys; access only via short-lived signed URLs after a
  permission check.
- **Validation**: every mutation input validated with Zod on the server.

## REST API (documented for future WordPress integration)

Base: `/api/v1`

| Method | Route                     | Purpose                          |
| ------ | ------------------------- | -------------------------------- |
| GET    | `/health`                 | liveness                         |
| GET    | `/jobs`                   | search, filter, paginate, sort   |
| GET    | `/jobs/[id]`              | job detail + similar jobs        |
| GET    | `/categories`             | category list                    |
| POST   | `/applications`           | submit application (auth)        |
| GET    | `/me/*`                   | seeker profile, saved jobs       |
| *      | `/employer/*`             | company & job management (auth)  |
| *      | `/admin/*`                | administration (ADMIN only)      |

Authentication for API consumers: Auth.js session cookie for the web app;
token-based service auth can be added later for external consumers (e.g. a
WordPress site linking into job listings) without touching business logic.

## Environments

All secrets/URLs via environment variables — see `.env.example`.
Nothing is hardcoded; `bingowork.de` / `hexfox.media` subdomain split is
purely a `NEXT_PUBLIC_APP_URL` + deployment concern.
