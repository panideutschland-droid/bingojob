// Production start: apply migrations when a real DATABASE_URL is set,
// but never let a missing/unreachable DB keep the site from booting
// (pages fall back to bundled demo data in that case).
import { execSync, spawn } from "child_process";

if (process.env.DATABASE_URL) {
  try {
    execSync("npx prisma migrate deploy", { stdio: "inherit" });
  } catch {
    console.error("prisma migrate deploy failed – starting anyway");
  }
} else {
  console.warn("DATABASE_URL not set – running on demo data");
}

const child = spawn("npx", ["next", "start"], {
  stdio: "inherit",
  shell: true,
});
child.on("exit", (code) => process.exit(code ?? 0));
