"use client";

import Link from "next/link";
import { Award, BadgeCheck, Calendar, Clock, MapPin } from "lucide-react";
import type { DemoTalent } from "@/lib/demo-data";
import { useLocale } from "@/i18n/locale-provider";
import { cn } from "@/lib/utils";

export function TalentCard({ talent }: { talent: DemoTalent }) {
  const { d } = useLocale();

  return (
    <li className="rounded-xl border border-border bg-card p-4 shadow-sm">
      <div className="flex items-start gap-4">
        <div
          className={cn(
            "flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-white",
            talent.color
          )}
        >
          {talent.initials}
        </div>
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 text-sm font-bold text-foreground">
            {talent.name}
            {talent.verified && (
              <BadgeCheck
                className="h-4 w-4 text-brand-green"
                aria-label={d.talentePage.verified}
              />
            )}
            {talent.pro && (
              <span className="rounded-full bg-brand-orange px-2 py-0.5 text-[0.6rem] font-extrabold uppercase tracking-wide text-white">
                Pro
              </span>
            )}
          </p>
          <p className="text-sm font-semibold text-navy">{talent.headline}</p>
          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {talent.city}
            </span>
            {talent.remote && <span className="rounded-full bg-muted px-1.5 py-px text-[0.6rem]">{d.common.homeoffice}</span>}
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {talent.experienceYears} {d.talentePage.yearsExp}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {talent.availability}
            </span>
          </p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {talent.skills.map((s) => (
          <span key={s} className="rounded-full bg-muted px-2.5 py-1 text-[0.68rem] font-medium text-foreground/80">
            {s}
          </span>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Award className="h-4 w-4 text-brand-orange" />
          {talent.certificates}{" "}
          {talent.certificates === 1
            ? d.talentePage.certSingular
            : d.talentePage.certPlural}
        </span>
        <Link
          href="/unternehmen"
          className="rounded-full bg-secondary px-4 py-1.5 text-xs font-bold text-secondary-foreground hover:bg-secondary/90"
        >
          {d.talentePage.requestProfile}
        </Link>
      </div>
    </li>
  );
}
