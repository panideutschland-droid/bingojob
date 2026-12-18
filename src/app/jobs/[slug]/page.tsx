import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Briefcase,
  Building2,
  Calendar,
  Euro,
  Home,
  MapPin,
  Tag,
} from "lucide-react";
import { JobCard } from "@/components/job-card";
import { DEMO_JOBS } from "@/lib/demo-data";
import { cn } from "@/lib/utils";
import { getDictionary, getLocale } from "@/i18n/server";

const BADGE_STYLES = {
  top: "bg-orange-100 text-brand-orange",
  beliebt: "bg-emerald-100 text-emerald-600",
  neu: "bg-slate-200 text-slate-600",
} as const;

export function generateStaticParams() {
  return DEMO_JOBS.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = DEMO_JOBS.find((j) => j.slug === slug);
  if (!job) return {};
  return {
    title: `${job.title} bei ${job.company}`,
    description: `${job.title} in ${job.city} (${job.type}) – ${job.company}. Jetzt auf BinGoJob bewerben.`,
    openGraph: { type: "article" },
  };
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const d = await getDictionary();
  const locale = await getLocale();
  const numLocale = locale === "en" ? "en-GB" : "de-DE";
  const { slug } = await params;
  const job = DEMO_JOBS.find((j) => j.slug === slug);
  if (!job) notFound();

  const CompanyIcon = job.companyIcon;
  const similar = DEMO_JOBS.filter(
    (j) => j.slug !== job.slug && j.category === job.category
  )
    .concat(DEMO_JOBS.filter((j) => j.slug !== job.slug && j.category !== job.category))
    .slice(0, 3);

  const salary =
    job.salaryMin && job.salaryMax
      ? `${job.salaryMin.toLocaleString(numLocale)} – ${job.salaryMax.toLocaleString(numLocale)} ${d.jobDetail.salarySuffix}`
      : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description.join("\n\n"),
    hiringOrganization: { "@type": "Organization", name: job.company },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.city,
        postalCode: job.postalCode,
        addressCountry: "DE",
      },
    },
    employmentType: job.type === "Vollzeit" ? "FULL_TIME" : job.type === "Teilzeit" ? "PART_TIME" : "OTHER",
    jobLocationType: job.remote ? "TELECOMMUTE" : undefined,
    industry: job.category,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="bg-navy py-8">
        <div className="container">
          <Link
            href="/jobs"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/70 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {d.jobDetail.back}
          </Link>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {job.badge && (
              <span className={cn("rounded-full px-2.5 py-0.5 text-[0.65rem] font-semibold", BADGE_STYLES[job.badge.variant])}>
                {job.badge.label}
              </span>
            )}
            <span className="rounded bg-white/10 px-1.5 py-0.5 text-[0.65rem] uppercase text-white/70">
              {d.common.demoAd}
            </span>
          </div>
          <h1 className="mt-2 font-display text-2xl font-extrabold leading-tight text-white sm:text-3xl">
            {job.title}
          </h1>
          <p className="mt-2 text-sm font-medium text-white/85">{job.company}</p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs text-white/80">
            <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
              <MapPin className="h-3.5 w-3.5" /> {job.city} ({job.postalCode})
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
              <Briefcase className="h-3.5 w-3.5" /> {job.type}
            </span>
            {job.remote && (
              <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
                <Home className="h-3.5 w-3.5" /> {d.jobDetail.remoteOk}
              </span>
            )}
            <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
              <Tag className="h-3.5 w-3.5" /> {job.category}
            </span>
            {salary && (
              <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
                <Euro className="h-3.5 w-3.5" /> {salary}
              </span>
            )}
            <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
              <Calendar className="h-3.5 w-3.5" /> {job.publishedLabel}
            </span>
          </div>
        </div>
      </section>

      <section className="container grid gap-6 py-8 lg:grid-cols-[1fr_20rem]">
        {/* main column */}
        <div>
          <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <h2 className="text-base font-extrabold text-navy">{d.jobDetail.description}</h2>
            {job.description.map((p, i) => (
              <p key={i} className="mt-3 text-sm leading-relaxed text-foreground/85">
                {p}
              </p>
            ))}
            <h3 className="mt-5 text-sm font-extrabold text-navy">{d.jobDetail.requirements}</h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {job.skills.map((s) => (
                <li key={s} className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-foreground/80">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* apply */}
          <div className="mt-4 rounded-xl border border-brand-orange/30 bg-orange-50 p-5">
            <h2 className="text-base font-extrabold text-navy">{d.jobDetail.interest}</h2>
            <p className="mt-1 text-sm text-foreground/75">
              {d.jobDetail.interestText}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href="/registrieren"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow hover:bg-primary/90"
              >
                {d.jobDetail.applyNow}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-xl border border-input bg-white px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-muted"
              >
                <Bookmark className="h-4 w-4" />
                {d.jobDetail.save}
              </button>
            </div>
          </div>
        </div>

        {/* sidebar */}
        <aside>
          <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className={cn("flex h-11 w-11 items-center justify-center rounded-full text-white", job.companyColor)}>
                {CompanyIcon ? (
                  <CompanyIcon className="h-5 w-5" />
                ) : (
                  <Building2 className="h-5 w-5" />
                )}
              </div>
              <div>
                <p className={cn("text-sm font-extrabold", job.companyTextClass)}>
                  {job.companyText[0]}{job.companyText[1]}
                </p>
                <p className="text-xs text-muted-foreground">{job.city}</p>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              {d.jobDetail.companySoon}
            </p>
          </div>
        </aside>
      </section>

      {/* similar jobs */}
      <section className="container pb-10">
        <h2 className="flex items-center gap-2 text-lg font-extrabold text-navy">
          <span aria-hidden className="h-6 w-1 rounded-full bg-brand-orange" />
          {d.jobDetail.similar}
        </h2>
        <ul className="mt-4 flex flex-col gap-3">
          {similar.map((j) => (
            <JobCard key={j.slug} job={j} />
          ))}
        </ul>
      </section>
    </>
  );
}
