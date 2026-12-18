// Gmail API sender – OAuth2, pure fetch, no SMTP dependency.
// Needs env: GMAIL_CLIENT_ID, GMAIL_CLIENT_SECRET, GMAIL_REFRESH_TOKEN.
// One-time token setup: `node scripts/gmail-auth.mjs`

const TOKEN_URL = "https://oauth2.googleapis.com/token";
const SEND_URL = "https://gmail.googleapis.com/gmail/v1/users/me/messages/send";

let cached: { token: string; expiresAt: number } | null = null;

async function accessToken(): Promise<string> {
  if (cached && cached.expiresAt > Date.now() + 60_000) return cached.token;

  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: process.env.GMAIL_CLIENT_ID!,
      client_secret: process.env.GMAIL_CLIENT_SECRET!,
      refresh_token: process.env.GMAIL_REFRESH_TOKEN!,
      grant_type: "refresh_token",
    }),
  });
  if (!res.ok) throw new Error(`Gmail token refresh failed: ${await res.text()}`);
  const json = await res.json();
  cached = {
    token: json.access_token,
    expiresAt: Date.now() + json.expires_in * 1000,
  };
  return cached.token;
}

function encodeAddress(from: string): string {
  // RFC 2047-encode the display name; keep the <addr> part as-is
  const m = from.match(/^(.*)<([^>]+)>\s*$/);
  if (!m) return from;
  const name = m[1].trim();
  const encoded = /[^\x20-\x7E]/.test(name)
    ? `=?UTF-8?B?${Buffer.from(name).toString("base64")}?=`
    : name;
  return `${encoded} <${m[2].trim()}>`;
}

// Build a raw RFC 822 message; multipart/mixed when attachments exist.
export function buildRawMessage(opts: {
  from: string;
  to: string;
  subject: string;
  html: string;
  attachments?: { filename: string; content: Buffer }[];
}): string {
  const boundary = `bingojob_${Date.now().toString(36)}`;
  const subject = /[^\x20-\x7E]/.test(opts.subject)
    ? `=?UTF-8?B?${Buffer.from(opts.subject).toString("base64")}?=`
    : opts.subject;

  const headers = [
    `From: ${encodeAddress(opts.from)}`,
    `To: ${opts.to}`,
    `Subject: ${subject}`,
    "MIME-Version: 1.0",
  ];

  const attach = opts.attachments?.length ? opts.attachments : null;
  if (!attach) {
    return Buffer.from(
      [
        ...headers,
        "",
        'Content-Type: text/html; charset="UTF-8"',
        "Content-Transfer-Encoding: base64",
        "",
        Buffer.from(opts.html).toString("base64"),
      ].join("\r\n")
    ).toString("base64url");
  }

  const inner = `alt_${boundary}`;
  const parts: string[] = [];
  parts.push(
    `Content-Type: multipart/alternative; boundary="${inner}"`,
    "",
    `--${inner}`,
    'Content-Type: text/html; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    "",
    Buffer.from(opts.html).toString("base64"),
    `--${inner}--`
  );
  for (const a of attach) {
    parts.push(
      `--${boundary}`,
      `Content-Type: application/octet-stream; name="${a.filename}"`,
      "Content-Transfer-Encoding: base64",
      `Content-Disposition: attachment; filename="${a.filename}"`,
      "",
      a.content.toString("base64")
    );
  }
  parts.push(`--${boundary}--`);

  return Buffer.from(
    [
      ...headers,
      `Content-Type: multipart/mixed; boundary="${boundary}"`,
      "",
      `--${boundary}`,
      ...parts,
    ].join("\r\n")
  ).toString("base64url");
}

export async function sendViaGmail(msg: {
  from: string;
  to: string;
  subject: string;
  html: string;
  attachments?: { filename: string; content: Buffer }[];
}): Promise<void> {
  const token = await accessToken();
  const res = await fetch(SEND_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ raw: buildRawMessage(msg) }),
  });
  if (!res.ok) throw new Error(`Gmail send failed (${res.status}): ${await res.text()}`);
}
