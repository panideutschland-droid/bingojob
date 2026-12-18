import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Search, Users } from "lucide-react";
import { JobAdForm } from "@/components/forms/job-ad-form";
import { getDictionary } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const d = await getDictionary();
  return {
    title: d.unternehmenPage.kicker,
    description: d.unternehmenPage.intro,
  };
}

const BENEFIT_ICONS = [Search, Users, BadgeCheck];

export default async function UnternehmenPage() {
  const d = await getDictionary();

  return (
    <>
      <section className="bg-navy py-10">
        <div className="container max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-orange">
            {d.unternehmenPage.kicker}
          </p>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
            {d.unternehmenPage.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
            {d.unternehmenPage.intro}
          </p>
          <Link
            href="/talente"
            className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-orange hover:underline"
          >
            {d.unternehmenPage.talentpool}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="container max-w-3xl py-8">
        <div className="grid gap-3 sm:grid-cols-3">
          {d.unternehmenPage.benefits.map((b, i) => {
            const Icon = BENEFIT_ICONS[i] ?? BadgeCheck;
            return (
              <div key={b.title} className="rounded-xl border border-border bg-card p-4 shadow-sm">
                <Icon className="h-6 w-6 text-brand-orange" />
                <p className="mt-2 text-sm font-bold text-foreground">{b.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{b.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="container max-w-3xl pb-10">
        <JobAdForm />
      </section>
    </>
  );
}
