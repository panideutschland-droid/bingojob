# BinGoJob

Independent German job portal by **Hexfox.media** — bingowork.de

> "Du wählst deinen Erfolg. Treffen statt suchen."

Standalone Next.js application. **No WordPress** in the current phase.

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in values
npx prisma generate
npm run dev
```

Requirements: Node.js 20+, PostgreSQL 14+ (local or hosted).

## Docs

- `docs/ARCHITECTURE.md` — stack, structure, API plan
- `docs/ROADMAP.md` — phased build plan + open questions
- `prisma/schema.prisma` — data model proposal
- `docs/design/` — original design references (private)

## Environment

All credentials live in `.env.local` — see `.env.example` for the full list
(database, Auth.js secret, S3 storage, SMTP). Nothing is hardcoded.
