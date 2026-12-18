"use client";

import Link from "next/link";
import { ArrowRight, Bookmark, MapPin } from "lucide-react";
import type { DemoJob } from "@/lib/demo-data";
import { useLocale } from "@/i18n/locale-provider";
import { cn } from "@/lib/utils";

const BADGE_STYLES = {
  top: "bg-orange-100 text-brand-orange",
  beliebt: "bg-emerald-100 text-emerald-600",
  neu: "bg-slate-200 text-slate-600",
} as const;

export function JobCard({ job }: { job: DemoJob }) {
  const { d } = useLocale();
  const CompanyIcon = job.companyIcon;

  return (
    <li className="rounded-xl border border-border bg-card p-4 shadow-sm">
      <div className="flex items-start gap-4">
        {/* company logo */}
        <div className="w-20 shrink-0 text-center">
          <div
            className={cn(
              "mx-auto flex h-10 w-10 items-center justify-center rounded-full text-white",
              job.companyColor
            )}
          >
            {CompanyIcon ? (
              <CompanyIcon className="h-5 w-5" />
            ) : (
              <span className="text-sm font-extrabold">
                {job.companyText[0].charAt(0)}
              </span>
            )}
          </div>
          <p
            className={cn(
              "mt-1 text-[0.68rem] font-bold leading-tight",
              job.companyTextClass
            )}
          >
            {job.companyText[0]}
            {job.companyText[1]}
          </p>
        </div>

        {/* job info */}
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-bold leading-snug text-foreground">
            <Link
              href={`/jobs/${job.slug}`}
              className="hover:text-brand-orange"
            >
              {job.title}
            </Link>
          </h3>
          <p className="mt-1 text-xs font-medium text-muted-foreground">
            {job.company}
          </p>
          <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            {job.city} • {job.type}
            {job.remote && (
              <span className="ml-1 rounded-full bg-muted px-1.5 py-px text-[0.6rem]">
                {d.common.homeoffice}
              </span>
            )}
          </p>
          <p className="mt-0.5 text-[0.65rem] text-muted-foreground/80">
            {job.publishedLabel}
          </p>
        </div>

        {/* badge + bookmark */}
        <div className="flex shrink-0 flex-col items-end gap-2">
          {job.badge && (
            <span
              className={cn(
                "rounded-full px-2.5 py-0.5 text-[0.65rem] font-semibold",
                BADGE_STYLES[job.badge.variant]
              )}
            >
              {job.badge.label}
            </span>
          )}
          <button
            type="button"
            aria-label={`${job.title} ${d.jobDetail.saveAria}`}
            className="text-muted-foreground transition-colors hover:text-brand-orange"
          >
            <Bookmark className="h-5 w-5" strokeWidth={1.8} />
          </button>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
        <span className="text-[0.65rem] font-medium uppercase tracking-wide text-muted-foreground/70">
          {d.common.demoAd}
        </span>
        <Link
          href={`/jobs/${job.slug}`}
          className="flex items-center gap-1 text-xs font-bold text-brand-orange hover:underline"
        >
          {d.common.apply}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </li>
  );
}
