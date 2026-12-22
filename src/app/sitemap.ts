import type { MetadataRoute } from "next";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

const BASE = process.env.NEXT_PUBLIC_APP_URL ?? "https://bingowork.de";

const STATIC_PAGES = [
  { path: "", priority: 1.0, changeFrequency: "daily" as const },
  { path: "/jobs", priority: 0.9, changeFrequency: "hourly" as const },
  { path: "/talente", priority: 0.9, changeFrequency: "hourly" as const },
  { path: "/unternehmen", priority: 0.8, changeFrequency: "weekly" as const },
  { path: "/registrieren", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/ratgeber", priority: 0.5, changeFrequency: "weekly" as const },
  { path: "/kontakt", priority: 0.4, changeFrequency: "monthly" as const },
  { path: "/impressum", priority: 0.2, changeFrequency: "yearly" as const },
  { path: "/datenschutz", priority: 0.2, changeFrequency: "yearly" as const },
  { path: "/agb", priority: 0.2, changeFrequency: "yearly" as const },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = STATIC_PAGES.map((p) => ({
    url: `${BASE}${p.path}`,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));

  try {
    const jobs = await prisma.job.findMany({
      where: { status: "PUBLISHED" },
      select: { slug: true, updatedAt: true },
    });
    return [
      ...staticEntries,
      ...jobs.map((j) => ({
        url: `${BASE}/jobs/${j.slug}`,
        lastModified: j.updatedAt,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      })),
    ];
  } catch {
    return staticEntries; // DB offline – still serve the static map
  }
}
