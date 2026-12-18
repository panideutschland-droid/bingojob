import { z } from "zod";
import { apiMessages, type ApiMessages } from "./messages";
import { DEFAULT_LOCALE, type Locale } from "@/i18n/dictionaries";

// Optional checkbox -> coerce to boolean (absent = false)
const checkboxBool = z
  .union([z.boolean(), z.string()])
  .optional()
  .transform((v) => v === true || v === "true" || v === "on");

function buildSchemas(e: ApiMessages) {
  // HTML checkboxes submit "on"/"true" strings – accept and require a truthy value.
  const consentTrue = z.union(
    [z.literal(true), z.literal("true"), z.literal("on")],
    { error: e.consentRequired }
  );

  const billingCycle = z
    .union([z.literal("1"), z.literal("2"), z.literal("3")])
    .optional()
    .transform((v) => (v ? (Number(v) as 1 | 2 | 3) : 1));

  const baseFields = {
    email: z.string().email(e.email),
    password: z.string().min(8, e.passwordMin),
  };

  const seekerRegisterSchema = z.object({
    role: z.literal("seeker"),
    ...baseFields,
    plan: z.enum(["free", "pro"]).optional().default("free"),
    billingCycle,
    firstName: z.string().min(1, e.firstName),
    lastName: z.string().min(1, e.lastName),
    birthDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, e.birthDateFormat)
      .refine((v) => {
        const age = (Date.now() - new Date(v).getTime()) / 3.156e10;
        return age >= 15 && age <= 100;
      }, e.birthDateAge)
      .optional(),
    gender: z
      .enum(["maennlich", "weiblich", "divers", "keine-angabe"])
      .optional(),
    headline: z.string().min(2, e.headline),
    city: z.string().min(1, e.city),
    desiredJobTypes: z
      .array(z.enum(["Vollzeit", "Teilzeit", "Minijob"]))
      .min(1, e.desiredJobTypes),
    skills: z.string().min(2, e.skills),
    remotePreferred: checkboxBool,
    consentTerms: consentTrue,
    consentPublicProfile: consentTrue,
    consentNewsletter: checkboxBool,
    consentForwarding: checkboxBool,
  });

  const employerRegisterSchema = z.object({
    role: z.literal("employer"),
    ...baseFields,
    companyName: z.string().min(2, e.companyName),
    contactName: z.string().min(2, e.contactName),
    city: z.string().min(1, e.companyCity),
    plan: z.enum(["basis", "pro"]).optional().default("basis"),
    billingCycle,
    consentTerms: consentTrue,
    consentCompanyPublic: consentTrue,
    consentNewsletter: checkboxBool,
  });

  return z.discriminatedUnion("role", [
    seekerRegisterSchema,
    employerRegisterSchema,
  ]);
}

export function registerSchemaFor(locale: Locale = DEFAULT_LOCALE) {
  return buildSchemas(apiMessages(locale));
}

export const registerSchema = registerSchemaFor();
