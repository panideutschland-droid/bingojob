"use client";

import Link from "next/link";
import {
  Laptop,
  Wrench,
  HeartPulse,
  Megaphone,
  UtensilsCrossed,
  TrendingUp,
  Truck,
  HandCoins,
  FolderKanban,
  GraduationCap,
  Briefcase,
} from "lucide-react";
import type { CategoryCard } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { useLocale } from "@/i18n/locale-provider";

const ICONS: Record<string, typeof Briefcase> = {
  laptop: Laptop,
  wrench: Wrench,
  "heart-pulse": HeartPulse,
  megaphone: Megaphone,
  utensils: UtensilsCrossed,
  "trending-up": TrendingUp,
  truck: Truck,
  "hand-coins": HandCoins,
  "folder-kanban": FolderKanban,
  "graduation-cap": GraduationCap,
};

export function PopularCategories({
  categories,
}: {
  categories: CategoryCard[];
}) {
  const { d } = useLocale();

  return (
    <section className="container py-10">
      <SectionHeading title={d.sections.popular} />
      <div className="mt-6 flex gap-3 overflow-x-auto pb-2 sm:grid sm:grid-cols-4 sm:overflow-visible lg:grid-cols-5">
        {categories.map((cat) => {
          const Icon = ICONS[cat.iconName] ?? Briefcase;
          return (
            <Link
              key={cat.slug}
              href={`/jobs?kategorie=${encodeURIComponent(cat.name)}`}
              className="group flex min-w-32 flex-col items-center gap-2 rounded-xl border border-border bg-white p-4 text-center shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-orange hover:shadow-md"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy/5 text-navy transition-colors group-hover:bg-brand-orange group-hover:text-white">
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-xs font-semibold text-foreground">
                {cat.name}
              </span>
              <span className="text-[0.7rem] text-foreground/50">
                {cat.jobCount.toLocaleString("de-DE")} {d.sections.jobsSuffix}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
