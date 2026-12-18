import { prisma } from "./db";
import { jobToCard, talentToCard } from "./mappers";
import { DEMO_CATEGORIES, DEMO_JOBS, DEMO_TALENTS } from "./demo-data";
import type { DemoJob, DemoTalent } from "./demo-data";
import type { Locale } from "@/i18n/dictionaries";

// Reads real data from Postgres; falls back to the in-repo demo
// arrays when the embedded dev database is not running, so the
// site never breaks during local development.

export interface CategoryCard {
  slug: string;
  name: string;
  iconName: string;
  jobCount: number;
}

export async function getJobs(locale: Locale): Promise<DemoJob[]> {
  try {
    const jobs = await prisma.job.findMany({
      where: { status: "PUBLISHED" },
      include: { company: true, category: { select: { name: true } } },
      orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
    });
    if (jobs.length) return jobs.map((j) => jobToCard(j, locale));
  } catch {
    // DB offline -> demo data (strip icon components – they are
    // functions and can't cross the server/client boundary)
  }
  return DEMO_JOBS.map((j) => ({ ...j, companyIcon: null }));
}

export async function getJobBySlug(
  slug: string,
  locale: Locale
): Promise<DemoJob | null> {
  try {
    const job = await prisma.job.findUnique({
      where: { slug },
      include: { company: true, category: { select: { name: true } } },
    });
    if (job) return jobToCard(job, locale);
  } catch {
    // DB offline -> demo data
  }
  const demo = DEMO_JOBS.find((j) => j.slug === slug);
  return demo ? { ...demo, companyIcon: null } : null;
}

const CATEGORY_ICON_NAMES: Record<string, string> = {
  "it-digital": "laptop",
  "handwerk-technik": "wrench",
  "gesundheit-pflege": "heart-pulse",
  "medien-marketing": "megaphone",
  "gastronomie-hotel": "utensils",
  "finanzen-controlling": "trending-up",
  logistik: "truck",
  vertrieb: "hand-coins",
  "verwaltung-buero": "folder-kanban",
  "bildung-wissenschaft": "graduation-cap",
};

export async function getCategories(): Promise<CategoryCard[]> {
  try {
    const cats = await prisma.category.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
      include: {
        _count: {
          select: { jobs: { where: { status: "PUBLISHED" } } },
        },
      },
    });
    if (cats.length) {
      return cats.map((c) => ({
        slug: c.slug,
        name: c.name,
        iconName: c.icon ?? "briefcase",
        jobCount: c._count.jobs,
      }));
    }
  } catch {
    // DB offline -> demo data
  }
  return DEMO_CATEGORIES.map((c) => ({
    slug: c.slug,
    name: c.name,
    iconName: CATEGORY_ICON_NAMES[c.slug] ?? "briefcase",
    jobCount: c.jobCount,
  }));
}

export async function getTalents(locale: Locale): Promise<DemoTalent[]> {
  try {
    const profiles = await prisma.jobSeekerProfile.findMany({
      where: {
        visibility: { not: "PRIVATE" },
        user: { status: "APPROVED", isActive: true },
      },
      // Pro members rank first in the talent pool
      orderBy: [{ planTier: "desc" }, { createdAt: "desc" }],
      include: {
        user: true,
        _count: { select: { credentials: true } },
      },
    });
    if (profiles.length) {
      return profiles.map((p) => ({
        ...talentToCard(p, locale),
        certificates: p._count.credentials,
      }));
    }
  } catch {
    // DB offline -> demo data
  }
  return DEMO_TALENTS;
}
