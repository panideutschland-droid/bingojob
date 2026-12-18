import { SITE_DOMAIN, SITE_EMAIL, SITE_NAME } from "./legal";
import { sendViaGmail } from "./gmail";

// Outbound mail for BinGoJob.
// Priority: 1) Gmail API (GMAIL_* env, real bingowork2022@gmail.com)
//           2) Resend API (RESEND_API_KEY)
//           3) dev outbox – logged to the server console

interface Attachment {
  filename: string;
  content: Buffer;
}

interface MailMessage {
  to: string;
  subject: string;
  html: string;
  attachments?: Attachment[];
}

const FROM =
  process.env.MAIL_FROM ?? `${SITE_NAME} <${SITE_EMAIL}>`;

export async function sendMail(msg: MailMessage): Promise<void> {
  const hasGmail =
    process.env.GMAIL_CLIENT_ID &&
    process.env.GMAIL_CLIENT_SECRET &&
    process.env.GMAIL_REFRESH_TOKEN;
  if (hasGmail) {
    await sendViaGmail({ from: FROM, ...msg });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.log(
      [
        "───── DEMO OUTBOX (no RESEND_API_KEY) ─────",
        `From:    ${FROM}`,
        `To:      ${msg.to}`,
        `Subject: ${msg.subject}`,
        `Attachments: ${(msg.attachments ?? [])
          .map((a) => `${a.filename} (${a.content.length} B)`)
          .join(", ") || "none"}`,
        msg.html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(),
        "───────────────────────────────────────────",
      ].join("\n")
    );
    return;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: FROM,
      to: [msg.to],
      subject: msg.subject,
      html: msg.html,
      attachments: (msg.attachments ?? []).map((a) => ({
        filename: a.filename,
        content: a.content.toString("base64"),
      })),
    }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Email send failed (${res.status}): ${text}`);
  }
}

// ── verification email (double opt-in + consent PDF) ──

export function verificationEmailHtml(opts: {
  name: string;
  verifyUrl: string;
  locale: "de" | "en";
}): string {
  const isEn = opts.locale === "en";
  const h = {
    title: isEn
      ? "Please confirm your email address"
      : "Bitte bestätigen Sie Ihre E-Mail-Adresse",
    hello: isEn ? `Hello ${opts.name},` : `Hallo ${opts.name},`,
    intro: isEn
      ? "thank you for registering on BinGoJob (bingowork.de). Please confirm your email address by clicking the button below. Attached to this email you will find a PDF with all consents you granted during registration."
      : "vielen Dank für Ihre Registrierung bei BinGoJob (bingowork.de). Bitte bestätigen Sie Ihre E-Mail-Adresse über den Button unten. Im Anhang dieser E-Mail finden Sie eine PDF mit allen von Ihnen erteilten Einwilligungen.",
    next: isEn
      ? "After confirming, the BinGoJob team will manually review your profile. We will notify you as soon as it is approved."
      : "Nach der Bestätigung prüft das BinGoJob-Team Ihr Profil manuell. Wir benachrichtigen Sie, sobald es freigeschaltet ist.",
    button: isEn ? "Confirm email address" : "E-Mail-Adresse bestätigen",
    footer: isEn
      ? `If you did not register, please ignore this email or contact ${SITE_EMAIL}.`
      : `Falls Sie sich nicht registriert haben, ignorieren Sie diese E-Mail oder schreiben Sie an ${SITE_EMAIL}.`,
  };

  return `<!doctype html><html><body style="margin:0;background:#F5F7FA;font-family:Arial,sans-serif">
  <div style="max-width:560px;margin:24px auto;background:#fff;border-radius:12px;overflow:hidden">
    <div style="background:#0B1733;padding:20px 24px;color:#fff;font-size:20px;font-weight:bold">
      Bin<span style="color:#FF6900">Go</span>Job
    </div>
    <div style="padding:24px">
      <h1 style="font-size:18px;color:#0B1733;margin:0 0 12px">${h.title}</h1>
      <p style="font-size:14px;color:#18243A;line-height:1.6">${h.hello}<br>${h.intro}</p>
      <p style="font-size:14px;color:#18243A;line-height:1.6">${h.next}</p>
      <p style="text-align:center;margin:28px 0">
        <a href="${opts.verifyUrl}" style="background:#FF6900;color:#fff;padding:12px 32px;border-radius:10px;text-decoration:none;font-weight:bold;font-size:14px">${h.button}</a>
      </p>
      <p style="font-size:12px;color:#777;line-height:1.6">${h.footer}</p>
    </div>
    <div style="background:#F5F7FA;padding:14px 24px;font-size:11px;color:#888">
      ${SITE_NAME} – ${SITE_DOMAIN} | ${SITE_EMAIL}
    </div>
  </div>
</body></html>`;
}
