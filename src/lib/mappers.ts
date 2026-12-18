import type { Job, Company, JobSeekerProfile, User } from "@prisma/client";
import type { DemoJob, DemoTalent } from "./demo-data";
import type { Locale } from "@/i18n/dictionaries";

// Deterministic brand-ish color per company name (letter avatars)
const PALETTE = [
  "bg-blue-600",
  "bg-emerald-600",
  "bg-violet-600",
  "bg-amber-600",
  "bg-sky-700",
  "bg-rose-700",
  "bg-slate-700",
  "bg-emerald-800",
];
const PALETTE_TEXT = [
  "text-blue-600",
  "text-emerald-600",
  "text-violet-600",
  "text-amber-700",
  "text-sky-700",
  "text-rose-700",
  "text-slate-700",
  "text-emerald-800",
];

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

const TYPE_LABEL: Record<string, string> = {
  VOLLZEIT: "Vollzeit",
  TEILZEIT: "Teilzeit",
  MINIJOB: "Minijob",
  FREELANCE: "Freelance",
  AUSBILDUNG: "Ausbildung",
  PRAKTIKUM: "Praktikum",
};

export function typeLabel(t: string): string {
  return TYPE_LABEL[t] ?? t;
}

function daysAgo(d: Date | null): number {
  if (!d) return 0;
  return Math.max(0, Math.floor((Date.now() - d.getTime()) / 864e5));
}

export function publishedLabel(d: Date | null, locale: Locale): string {
  const n = daysAgo(d);
  if (locale === "en") {
    if (n === 0) return "Today";
    if (n === 1) return "Yesterday";
    if (n < 14) return `${n} days ago`;
    return `${Math.floor(n / 7)} week${n >= 21 ? "s" : ""} ago`;
  }
  if (n === 0) return "Heute";
  if (n === 1) return "Gestern";
  if (n < 14) return `vor ${n} Tagen`;
  return n < 21 ? "vor 1 Woche" : `vor ${Math.floor(n / 7)} Wochen`;
}

// DB job (+company,+category) -> the card shape existing components use.
// companyIcon is always null for real data (letter avatar) which keeps
// the object fully serializable across the server/client boundary.
export function jobToCard(
  job: Job & { company: Company; category: { name: string } | null },
  locale: Locale
): DemoJob {
  const ago = daysAgo(job.publishedAt);
  const words = job.company.name.split(" ");
  return {
    slug: job.slug,
    title: job.title,
    company: job.company.name,
    companyIcon: null,
    companyColor: PALETTE[hash(job.company.name) % PALETTE.length],
    companyTextClass:
      PALETTE_TEXT[hash(job.company.name) % PALETTE_TEXT.length],
    companyText: [words[0] ?? job.company.name, words.slice(1).join(" ")],
    city: job.city,
    postalCode: job.postalCode ?? "",
    type: typeLabel(job.employmentType),
    remote: job.remote,
    category: job.category?.name ?? "",
    salaryMin: job.salaryVisible ? (job.salaryMin ?? undefined) : undefined,
    salaryMax: job.salaryVisible ? (job.salaryMax ?? undefined) : undefined,
    publishedLabel: publishedLabel(job.publishedAt, locale),
    publishedDaysAgo: ago,
    skills: job.skills,
    description: job.description.split(/\n\n+/),
    badge: job.featured
      ? { label: "Top Job", variant: "top" }
      : ago <= 3
        ? { label: "Neu", variant: "neu" }
        : undefined,
  };
}

// JobSeekerProfile (+user) -> anonymized talent card shape.
export function talentToCard(
  profile: JobSeekerProfile & { user: User },
  locale: Locale
): DemoTalent {
  const initials = (
    (profile.firstName?.[0] ?? "") + (profile.lastName?.[0] ?? "")
  ).toUpperCase();
  const anon =
    profile.firstName && profile.lastName
      ? `${profile.firstName} ${profile.lastName[0]}.`
      : (profile.user.name ?? "Profil");
  const now = new Date();
  const avail = !profile.availableFrom
    ? locale === "en"
      ? "Immediately"
      : "Ab sofort"
    : profile.availableFrom <= now
      ? locale === "en"
        ? "Immediately"
        : "Ab sofort"
      : locale === "en"
        ? `From ${profile.availableFrom.toLocaleDateString("en-GB")}`
        : `Ab ${profile.availableFrom.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit" })}.`;
  return {
    id: profile.id,
    initials: initials || "??",
    color: PALETTE[hash(profile.id) % PALETTE.length],
    name: anon,
    headline: profile.headline ?? "",
    city: profile.city ?? "",
    remote: profile.remotePreferred,
    experienceYears: profile.experienceYears ?? 0,
    skills: profile.skills,
    certificates: 0, // filled by caller via credential count
    availability: avail,
    desiredType: typeLabel(profile.desiredJobTypes[0] ?? ""),
    verified: profile.user.status === "APPROVED",
    pro: profile.planTier === "PRO",
  };
}
