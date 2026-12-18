import { z } from "zod";

// HTML checkboxes submit "on"/"true" strings – accept and require a truthy value.
const consentTrue = z.union([z.literal(true), z.literal("true"), z.literal("on")], {
  error: "Diese Einwilligung ist erforderlich.",
});

// Optional checkbox -> coerce to boolean (absent = false)
const checkboxBool = z
  .union([z.boolean(), z.string()])
  .optional()
  .transform((v) => v === true || v === "true" || v === "on");

const baseFields = {
  email: z.string().email("Bitte eine gültige E-Mail-Adresse eingeben."),
  password: z.string().min(8, "Das Passwort muss mindestens 8 Zeichen haben."),
};

export const seekerRegisterSchema = z.object({
  role: z.literal("seeker"),
  ...baseFields,
  firstName: z.string().min(1, "Bitte Ihren Vornamen angeben."),
  lastName: z.string().min(1, "Bitte Ihren Nachnamen angeben."),
  birthDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Bitte ein gültiges Datum angeben.")
    .refine((v) => {
      const age = (Date.now() - new Date(v).getTime()) / 3.156e10;
      return age >= 15 && age <= 100;
    }, "Bitte ein gültiges Geburtsdatum angeben (mindestens 15 Jahre).")
    .optional(),
  gender: z
    .enum(["maennlich", "weiblich", "divers", "keine-angabe"])
    .optional(),
  headline: z.string().min(2, "Bitte Ihre Berufsbezeichnung angeben."),
  city: z.string().min(1, "Bitte Ihren Ort angeben."),
  desiredJobTypes: z
    .array(z.enum(["Vollzeit", "Teilzeit", "Minijob"]))
    .min(1, "Bitte mindestens eine Arbeitszeit wählen."),
  skills: z.string().min(2, "Bitte mindestens eine Fähigkeit angeben."),
  remotePreferred: checkboxBool,
  consentTerms: consentTrue,
  consentPublicProfile: consentTrue,
});

export const employerRegisterSchema = z.object({
  role: z.literal("employer"),
  ...baseFields,
  companyName: z.string().min(2, "Bitte den Unternehmensnamen angeben."),
  contactName: z.string().min(2, "Bitte eine Ansprechperson angeben."),
  city: z.string().min(1, "Bitte den Unternehmensort angeben."),
  consentTerms: consentTrue,
  consentCompanyPublic: consentTrue,
});

export const registerSchema = z.discriminatedUnion("role", [
  seekerRegisterSchema,
  employerRegisterSchema,
]);
