import { z } from "zod";
import { apiMessages } from "./messages";
import { DEFAULT_LOCALE, type Locale } from "@/i18n/dictionaries";

export function jobAdSchemaFor(locale: Locale = DEFAULT_LOCALE) {
  const e = apiMessages(locale);
  return z.object({
    title: z.string().min(3, e.jobTitle),
    companyName: z.string().min(2, e.companyName),
    category: z.string().min(1, e.category),
    city: z.string().min(1, e.city),
    postalCode: z.string().optional(),
    employmentType: z.enum(["Vollzeit", "Teilzeit", "Minijob"], {
      error: e.employmentType,
    }),
    remote: z
      .union([z.boolean(), z.string()])
      .optional()
      .transform((v) => v === true || v === "true" || v === "on"),
    description: z.string().min(20, e.description),
    contactEmail: z.string().email(e.email),
    consentJobAdPublic: z.union(
      [z.literal(true), z.literal("true"), z.literal("on")],
      { error: e.consentRequired }
    ),
  });
}

export const jobAdSchema = jobAdSchemaFor();
