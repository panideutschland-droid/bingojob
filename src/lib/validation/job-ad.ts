import { z } from "zod";

export const jobAdSchema = z.object({
  title: z.string().min(3, "Bitte einen Jobtitel angeben (min. 3 Zeichen)."),
  companyName: z.string().min(2, "Bitte den Unternehmensnamen angeben."),
  category: z.string().min(1, "Bitte eine Kategorie wählen."),
  city: z.string().min(1, "Bitte den Ort angeben."),
  postalCode: z.string().optional(),
  employmentType: z.enum(["Vollzeit", "Teilzeit", "Minijob"]),
  remote: z
    .union([z.boolean(), z.string()])
    .optional()
    .transform((v) => v === true || v === "true" || v === "on"),
  description: z
    .string()
    .min(20, "Bitte eine Beschreibung angeben (min. 20 Zeichen)."),
  contactEmail: z.string().email("Bitte eine gültige E-Mail-Adresse eingeben."),
  consentJobAdPublic: z.union([z.literal(true), z.literal("true"), z.literal("on")], {
    error: "Diese Einwilligung ist erforderlich.",
  }),
});
