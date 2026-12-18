// Starts an embedded local PostgreSQL (no Docker, no account needed).
// Data lives in .pgdata/ – gitignored. Default creds are local-dev only.
//
//   node scripts/db-start.mjs   (keep running while developing)
//
// DATABASE_URL: postgresql://postgres:dev@localhost:5434/bingojob

import EmbeddedPostgres from "embedded-postgres";
import { existsSync, mkdirSync } from "node:fs";

const dataDir = new URL("../.pgdata", import.meta.url).pathname.replace(
  /^\/([A-Z]:)/,
  "$1"
);
mkdirSync(dataDir, { recursive: true });

const pg = new EmbeddedPostgres({
  databaseDir: dataDir,
  user: "postgres",
  password: "dev",
  port: 5434,
  persistent: true,
});

if (!existsSync(`${dataDir}/PG_VERSION`)) {
  await pg.initialise();
}
await pg.start();
try {
  await pg.createDatabase("bingojob");
} catch {
  /* already exists */
}

console.log("✓ PostgreSQL (embedded) running on localhost:5434");
console.log('  DATABASE_URL="postgresql://postgres:dev@localhost:5434/bingojob?schema=public"');

process.on("SIGINT", async () => {
  await pg.stop();
  process.exit(0);
});
process.on("SIGTERM", async () => {
  await pg.stop();
  process.exit(0);
});
