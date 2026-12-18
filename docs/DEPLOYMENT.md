# Deployment – bingowork.de on Hostinger (hPanel)

BinGoJob is a **Next.js app + PostgreSQL**. It does **not** go into
`public_html` — that folder is only for plain HTML/PHP sites.
Hostinger runs Node.js apps (incl. Next.js) as **Web Apps** on every
web/cloud hosting plan.

## 1. Domain (one-time, in hPanel)

1. hPanel → **Domains → Add domain** → `bingowork.de` → connect it to
   the hosting plan (it lives under the Hexfox Media account).
2. Point DNS: `bingowork.de` → the hosting's IP/nameservers
   (hPanel shows the exact values; propagation can take a few hours).

## 2. Create the web app

1. hPanel → **Websites → Create site → Web App** (Node.js).
2. Choose `bingowork.de` as the domain.
3. Provide the code — easiest is **Git repository** (auto-deploy on
   every push). Alternative: upload a project archive
   (`git archive` / zip, excluding `node_modules`, `.next`, `.pgdata`).
4. Settings: Node **22 (LTS)**, root `/`,
   build `npm install && npm run build`, start `npm run start`
   (`start` runs `prisma migrate deploy` first, then `next start`).

## 3. Database – PostgreSQL (required)

Hostinger shared/cloud hosting only offers **MySQL** – the schema uses
Postgres features (enums, arrays), so use an external free Postgres:

1. Create a free project at **neon.tech** (0.5 GB free tier).
2. Copy the pooled connection string.
3. Set it as `DATABASE_URL` in the app's environment (see below).
   First `npm run start` applies all migrations automatically.
   Seed demo data once via `node scripts/db-seed.mjs` (needs `DATABASE_URL`).

## 4. Environment variables (hPanel → Web App → Environment)

| Var | Value |
| --- | --- |
| `DATABASE_URL` | Neon pooled connection string |
| `NEXT_PUBLIC_APP_URL` | `https://bingowork.de` |
| `AUTH_SECRET` | random 32-byte secret (`openssl rand -base64 32`) |
| `ADMIN_TOKEN` | admin approval page secret (`/admin?key=…`) |
| `GMAIL_CLIENT_ID` / `GMAIL_CLIENT_SECRET` / `GMAIL_REFRESH_TOKEN` | from `node scripts/gmail-auth.mjs` (sends mail via bingowork2022@gmail.com) |
| `MAIL_FROM` | `BinGoJob <bingowork2022@gmail.com>` |
| `RESEND_API_KEY` | optional fallback sender |

## 5. Notes & limits

- Apps on Hostinger sleep after idle and cold-start on the next
  request (fine for launch traffic).
- 120 s request limit, no WebSockets/background workers on shared
  plans — the consent-PDF + email flow fits comfortably.
- Rollback, logs and restarts are in the Web App dashboard.
- SSL: hPanel → Security → **SSL** → free Let's Encrypt for
  bingowork.de + www.

## Local dev (unchanged)

```bash
node scripts/db-start.mjs   # embedded Postgres on :5434
npm run dev
```
