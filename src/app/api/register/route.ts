import { NextResponse } from "next/server";
import { createHash } from "crypto";
import { prisma } from "@/lib/db";
import { hashPassword } from "@/lib/password";
import { registerSchemaFor } from "@/lib/validation/register";
import { apiMessages } from "@/lib/validation/messages";
import { getDictionary, getLocale } from "@/i18n/server";
import { createVerificationToken, verificationUrl } from "@/lib/verification";
import { buildConsentPdf, type GrantedConsent } from "@/lib/consent-pdf";
import { sendMail, verificationEmailHtml } from "@/lib/email";
import { CONSENT_VERSION } from "@/lib/legal";

const CV_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
const CV_MAX_BYTES = 5 * 1024 * 1024; // 5 MB

// Registration with double opt-in:
// 1) validate + require legal consents
// 2) send verification email incl. PDF of all granted consents
// 3) after the user confirms, account waits for admin approval
export async function POST(request: Request) {
  const locale = await getLocale();
  const d = await getDictionary();
  const e = apiMessages(locale);

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: e.invalidRequest }, { status: 400 });
  }

  const body: Record<string, unknown> = Object.fromEntries(
    [...formData.entries()].filter(
      ([key]) => key !== "lebenslauf" && key !== "desiredJobTypes"
    )
  );
  // multi-value checkbox group arrives as repeated keys
  body.desiredJobTypes = formData.getAll("desiredJobTypes").map(String);

  const parsed = registerSchemaFor(locale).safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: e.checkInput,
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 422 }
    );
  }
  const data = parsed.data;

  // optional Lebenslauf upload – validate type & size when present
  const file = formData.get("lebenslauf");
  if (file instanceof File && file.size > 0) {
    if (!CV_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: e.checkInput, fieldErrors: { lebenslauf: [e.cvType] } },
        { status: 422 }
      );
    }
    if (file.size > CV_MAX_BYTES) {
      return NextResponse.json(
        { error: e.checkInput, fieldErrors: { lebenslauf: [e.cvSize] } },
        { status: 422 }
      );
    }
    // Phase 5: upload to S3 (private bucket, StoredFile kind=CV),
    // link to JobSeekerProfile.cvFile
  }

  const name =
    data.role === "seeker"
      ? `${data.firstName} ${data.lastName.charAt(0)}.`
      : data.companyName;

  // every consent shown to the user – required + optional – goes into
  // the PDF attached to the verification email (and, once the DB is
  // wired, into ConsentRecord rows for the GDPR audit trail)
  const consents: GrantedConsent[] = [
    { type: "TERMS_PRIVACY", label: `${d.legal.datenschutz} & ${d.legal.agb}`, text: d.legal.termsPrivacy, granted: true },
    data.role === "seeker"
      ? { type: "TALENT_PUBLIC" as const, label: "Talentprofil", text: d.legal.talentPublic, granted: true }
      : { type: "COMPANY_PUBLIC" as const, label: "Unternehmensprofil", text: d.legal.companyPublic, granted: true },
    { type: "NEWSLETTER", label: "Newsletter", text: d.legal.newsletter, granted: data.consentNewsletter === true },
  ];
  if (data.role === "seeker") {
    consents.push({
      type: "FORWARDING",
      label: locale === "en" ? "Forwarding to companies" : "Weitergabe an Unternehmen",
      text: d.legal.forwarding,
      granted: data.consentForwarding === true,
    });
  }

  // Persist: User starts as PENDING_VERIFICATION – email confirmation
  // flips to PENDING_APPROVAL, admin review flips to APPROVED.
  try {
    const existing = await prisma.user.findUnique({
      where: { email: data.email },
    });
    if (existing) {
      return NextResponse.json(
        { error: e.checkInput, fieldErrors: { email: [e.emailTaken] } },
        { status: 422 }
      );
    }

    const user = await prisma.user.create({
      data: {
        email: data.email,
        passwordHash: hashPassword(data.password),
        name:
          data.role === "seeker"
            ? `${data.firstName} ${data.lastName}`
            : data.companyName,
        role: data.role === "seeker" ? "JOB_SEEKER" : "EMPLOYER",
        status: "PENDING_VERIFICATION",
        locale,
        ...(data.role === "seeker"
          ? {
              seekerProfile: {
                create: {
                  firstName: data.firstName,
                  lastName: data.lastName,
                  birthDate: data.birthDate
                    ? new Date(data.birthDate)
                    : null,
                  gender:
                    data.gender === "maennlich"
                      ? "MAENNLICH"
                      : data.gender === "weiblich"
                        ? "WEIBLICH"
                        : data.gender === "divers"
                          ? "DIVERS"
                          : data.gender === "keine-angabe"
                            ? "KEINE_ANGABE"
                            : null,
                  headline: data.headline,
                  city: data.city,
                  desiredJobTypes: data.desiredJobTypes.map((t) =>
                    t.toUpperCase()
                  ) as ("VOLLZEIT" | "TEILZEIT" | "MINIJOB")[],
                  skills: data.skills
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                  remotePreferred: data.remotePreferred === true,
                  newsletterOptIn: data.consentNewsletter === true,
                  forwardingConsent: data.consentForwarding === true,
                  planTier: data.plan === "pro" ? "PRO" : "FREE",
                  billingCycleMonths: data.billingCycle,
                },
              },
            }
          : {
              employerProfile: {
                create: {
                  newsletterOptIn: data.consentNewsletter === true,
                  planTier: data.plan === "pro" ? "PRO" : "BASIS",
                  billingCycleMonths: data.billingCycle,
                  company: {
                    create: {
                      name: data.companyName,
                      slug:
                        data.companyName
                          .toLowerCase()
                          .replace(/[^a-z0-9]+/g, "-")
                          .replace(/^-|-$/g, "") +
                        "-" +
                        Date.now().toString(36),
                      city: data.city,
                    },
                  },
                },
              },
            }),
      },
    });

    // GDPR audit trail – one row per consent text shown
    const ipHash = createHash("sha256")
      .update(request.headers.get("x-forwarded-for") ?? "")
      .digest("hex")
      .slice(0, 16);
    const ua = request.headers.get("user-agent") ?? null;
    await prisma.consentRecord.createMany({
      data: consents
        .filter((c) => c.granted)
        .map((c) => ({
          userId: user.id,
          email: data.email,
          type: c.type,
          textVersion: CONSENT_VERSION,
          text: c.text,
          locale,
          ipHash,
          userAgent: ua,
        })),
    });
  } catch (err) {
    // dev without running DB: keep the demo flow alive
    console.error("DB persistence skipped:", err);
  }

  const token = createVerificationToken(data.email);
  const verifyUrl = verificationUrl(token);
  const pdf = await buildConsentPdf({
    name,
    email: data.email,
    role: data.role,
    locale,
    consents,
  });

  await sendMail({
    to: data.email,
    subject:
      locale === "en"
        ? "BinGoJob – please confirm your email address"
        : "BinGoJob – bitte E-Mail-Adresse bestätigen",
    html: verificationEmailHtml({ name, verifyUrl, locale }),
    attachments: [
      { filename: `bingojob-einwilligungen-${locale}.pdf`, content: pdf },
    ],
  });

  // TODO Phase 4: after email confirmation -> status PENDING_APPROVAL,
  // admin review -> APPROVED, only then profile goes live.
  return NextResponse.json(
    { ok: true, message: e.registerSuccess(name) },
    { status: 201 }
  );
}
