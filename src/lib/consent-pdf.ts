import PDFDocument from "pdfkit";
import {
  CONSENT_VERSION,
  SITE_DOMAIN,
  SITE_EMAIL,
  SITE_NAME,
  OPERATOR_NAME,
  OPERATOR_DOMAIN,
} from "./legal";
import type { Locale } from "@/i18n/dictionaries";

export interface GrantedConsent {
  type:
    | "TERMS_PRIVACY"
    | "TALENT_PUBLIC"
    | "COMPANY_PUBLIC"
    | "JOB_AD_PUBLIC"
    | "NEWSLETTER"
    | "FORWARDING";
  label: string; // e.g. "Datenschutz & AGB"
  text: string;
  granted: boolean;
}

// Generates the PDF summary of all consents the user granted at
// registration – attached to the double opt-in email so the user
// has a permanent record of what they agreed to.
export function buildConsentPdf(opts: {
  name: string;
  email: string;
  role: "seeker" | "employer";
  locale: Locale;
  consents: GrantedConsent[];
}): Promise<Buffer> {
  const isEn = opts.locale === "en";

  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: "A4", margin: 56 });
    const chunks: Buffer[] = [];
    doc.on("data", (c) => chunks.push(c));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    doc.fontSize(18).fillColor("#0B1733").text(SITE_NAME, { continued: true });
    doc
      .fontSize(10)
      .fillColor("#555")
      .text(` – ${SITE_DOMAIN} | ${OPERATOR_NAME} (${OPERATOR_DOMAIN})`);

    doc.moveDown(1.5);
    doc
      .fontSize(15)
      .fillColor("#0B1733")
      .text(
        isEn
          ? "Your consents at registration"
          : "Ihre Einwilligungen bei der Registrierung"
      );
    doc
      .fontSize(10)
      .fillColor("#555")
      .text(
        `${isEn ? "Version" : "Version"}: ${CONSENT_VERSION}  •  ${isEn ? "Date" : "Datum"}: ${new Date().toLocaleString(isEn ? "en-GB" : "de-DE")}`
      );

    doc.moveDown();
    doc
      .fontSize(11)
      .fillColor("#18243A")
      .text(
        `${isEn ? "Name" : "Name"}: ${opts.name}\n${isEn ? "Email" : "E-Mail"}: ${opts.email}\n${isEn ? "Account type" : "Kontoart"}: ${
          opts.role === "seeker"
            ? isEn
              ? "Job seeker (talent profile)"
              : "Jobsuchende:r (Talentprofil)"
            : isEn
              ? "Employer"
              : "Unternehmen"
        }`
      );

    doc.moveDown();
    opts.consents.forEach((c, i) => {
      doc
        .fontSize(11)
        .fillColor("#0B1733")
        .text(
          `${i + 1}. ${c.label} — ${c.granted ? (isEn ? "granted" : "erteilt") : isEn ? "not granted" : "nicht erteilt"}`,
          { underline: false }
        );
      doc
        .fontSize(9.5)
        .fillColor("#444")
        .text(c.text, { indent: 12 });
      doc.moveDown(0.7);
    });

    doc
      .fontSize(9)
      .fillColor("#777")
      .text(
        isEn
          ? `You can withdraw any consent at any time in your profile or via ${SITE_EMAIL}.`
          : `Sie können jede Einwilligung jederzeit in Ihrem Profil oder per E-Mail an ${SITE_EMAIL} widerrufen.`
      );

    doc.end();
  });
}
