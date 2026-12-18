// One-time Gmail OAuth setup for BinGoJob transactional email.
//
// 1) Google Cloud Console -> create project -> enable "Gmail API"
// 2) APIs & Services -> OAuth consent screen -> External -> fill name,
//    add scope gmail.send, add yourself as test user
// 3) Credentials -> Create OAuth client ID -> type "Web application",
//    redirect URI: http://localhost:3310/callback
// 4) Run:  GMAIL_CLIENT_ID=... GMAIL_CLIENT_SECRET=... node scripts/gmail-auth.mjs
//    or put both in .env first, then run: node scripts/gmail-auth.mjs
// 5) Browser opens -> sign in with bingowork2022@gmail.com -> the
//    refresh token is printed; paste it into .env as GMAIL_REFRESH_TOKEN.

import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { exec } from "node:child_process";

// load .env if present (no dotenv dependency)
const envPath = new URL("../.env", import.meta.url).pathname.replace(/^\/([A-Z]:)/, "$1");
if (existsSync(envPath)) {
  for (const line of readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const m = line.match(/^([A-Z_]+)="?(.*?)"?\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
}

const CLIENT_ID = process.env.GMAIL_CLIENT_ID;
const CLIENT_SECRET = process.env.GMAIL_CLIENT_SECRET;
const PORT = 3310;
const REDIRECT = `http://localhost:${PORT}/callback`;
const SCOPE = "https://www.googleapis.com/auth/gmail.send";

if (!CLIENT_ID || !CLIENT_SECRET) {
  console.error("Set GMAIL_CLIENT_ID and GMAIL_CLIENT_SECRET (env or .env) first.");
  process.exit(1);
}

const authUrl =
  "https://accounts.google.com/o/oauth2/v2/auth?" +
  new URLSearchParams({
    client_id: CLIENT_ID,
    redirect_uri: REDIRECT,
    response_type: "code",
    scope: SCOPE,
    access_type: "offline",
    prompt: "consent",
  });

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  if (url.pathname !== "/callback") return res.end("waiting for auth…");

  const code = url.searchParams.get("code");
  if (!code) {
    res.end("No code returned – check the OAuth client redirect URI.");
    return shutdown(1);
  }

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET,
      code,
      grant_type: "authorization_code",
      redirect_uri: REDIRECT,
    }),
  });
  const json = await tokenRes.json();

  if (!json.refresh_token) {
    console.error("Token response:", json);
    res.end("No refresh token – see console. Remove the app in myaccount.google.com/permissions and retry.");
    return shutdown(1);
  }

  console.log("\n✓ Success! Add these to your .env:\n");
  console.log(`GMAIL_REFRESH_TOKEN="${json.refresh_token}"\n`);
  res.end("<h2>Done – you can close this tab.</h2>");
  shutdown(0);
});

function shutdown(code) {
  server.close();
  setTimeout(() => process.exit(code), 300);
}

server.listen(PORT, () => {
  console.log(`Open this URL to authorize BinGoJob mail sending:\n\n${authUrl}\n`);
  exec(`start "" "${authUrl}"`); // Windows: open default browser
});
