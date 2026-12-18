import type { Metadata } from "next";
import Link from "next/link";
import { Briefcase, ChevronDown, ChevronLeft, ChevronRight, MapPin, Search, SlidersHorizontal } from "lucide-react";
import { JobCard } from "@/components/job-card";
import { EMPLOYMENT_TYPES, RADIUS_OPTIONS } from "@/lib/demo-data";
import { getCategories, getJobs } from "@/lib/data";
import { getDictionary, getLocale } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const d = await getDictionary();
  return {
    title: d.jobsPage.title,
    description: d.jobsPage.intro,
  };
}

const PAGE_SIZE = 5;

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const d = await getDictionary();
  const locale = await getLocale();
  const [allJobs, categories] = await Promise.all([
    getJobs(locale),
    getCategories(),
  ]);
  const sp = await searchParams;
  const q = String(sp.q ?? "").trim().toLowerCase();
  const ort = String(sp.ort ?? "").trim().toLowerCase();
  const radius = String(sp.radius ?? "25");
  const kategorie = String(sp.kategorie ?? "");
  const typ = String(sp.typ ?? "");
  const remote = sp.remote === "1";
  const sort = String(sp.sort ?? "neu");
  const seite = Math.max(1, parseInt(String(sp.seite ?? "1"), 10) || 1);

  let results = allJobs.filter((job) => {
    if (q) {
      const haystack = [job.title, job.company, ...job.skills].join(" ").toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    if (ort && !job.city.toLowerCase().includes(ort) && !job.postalCode.startsWith(ort)) return false;
    if (kategorie && job.category !== kategorie) return false;
    if (typ && job.type.toLowerCase() !== typ.toLowerCase()) return false;
    if (remote && !job.remote) return false;
    return true;
  });

  results = [...results].sort((a, b) =>
    sort === "alt" ? b.publishedDaysAgo - a.publishedDaysAgo : a.publishedDaysAgo - b.publishedDaysAgo
  );

  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const page = Math.min(seite, totalPages);
  const pageJobs = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const buildQuery = (overrides: Record<string, string>) => {
    const p = new URLSearchParams();
    const merged: Record<string, string> = { q, ort, radius, kategorie, typ, remote: remote ? "1" : "", sort, ...overrides };
    for (const [k, v] of Object.entries(merged)) if (v) p.set(k, v);
    return `/jobs?${p.toString()}`;
  };

  const fieldCls =
    "flex items-center gap-2.5 rounded-xl border border-input bg-white px-3.5 py-2.5";
  const inputCls =
    "w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground";

  return (
    <>
      <section className="bg-navy py-8">
        <div className="container">
          <h1 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
            {d.jobsPage.title}
          </h1>
          <p className="mt-1 text-sm text-white/70">
            {results.length} {results.length === 1 ? d.jobsPage.foundSingular : d.jobsPage.foundPlural}
            <span className="ml-2 rounded bg-white/10 px-1.5 py-0.5 text-[0.65rem] uppercase">{d.common.demoData}</span>
          </p>
        </div>
      </section>

      {/* filters */}
      <section className="container -mt-0 pt-5">
        <form action="/jobs" className="rounded-2xl border border-border bg-card p-4 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-bold text-navy">
            <SlidersHorizontal className="h-4 w-4" />
            {d.jobsPage.filter}
          </div>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            <label className={fieldCls}>
              <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
              <input type="text" name="q" defaultValue={q} placeholder={d.jobsPage.phKeyword} className={inputCls} />
            </label>
            <label className={fieldCls}>
              <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" />
              <input type="text" name="ort" defaultValue={ort} placeholder={d.jobsPage.phOrt} className={inputCls} />
            </label>
            <label className={fieldCls}>
              <Briefcase className="h-4 w-4 shrink-0 text-muted-foreground" />
              <select name="radius" defaultValue={radius} className="w-full appearance-none bg-transparent text-sm outline-none">
                {RADIUS_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.value === "de" ? d.hero.nationwide : `${d.hero.radius}: ${o.label}`}</option>
                ))}
              </select>
              <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
            </label>
            <label className={fieldCls}>
              <select name="kategorie" defaultValue={kategorie} className="w-full appearance-none bg-transparent text-sm outline-none">
                <option value="">{d.jobsPage.allCategories}</option>
                {categories.map((c) => (
                  <option key={c.slug} value={c.name}>{c.name}</option>
                ))}
              </select>
              <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
            </label>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {EMPLOYMENT_TYPES.map((t) => (
              <label key={t} className="cursor-pointer">
                <input type="radio" name="typ" value={t} defaultChecked={typ === t} className="peer sr-only" />
                <span className="inline-block rounded-full border border-input bg-white px-3.5 py-1.5 text-xs font-semibold text-foreground/70 peer-checked:border-brand-orange peer-checked:bg-orange-50 peer-checked:text-brand-orange">
                  {t}
                </span>
              </label>
            ))}
            <label className="cursor-pointer">
              <input type="radio" name="typ" value="" defaultChecked={!typ} className="peer sr-only" />
              <span className="inline-block rounded-full border border-input bg-white px-3.5 py-1.5 text-xs font-semibold text-foreground/70 peer-checked:border-brand-orange peer-checked:bg-orange-50 peer-checked:text-brand-orange">
                {d.jobsPage.all}
              </span>
            </label>
            <label className="cursor-pointer">
              <input type="checkbox" name="remote" value="1" defaultChecked={remote} className="peer sr-only" />
              <span className="inline-block rounded-full border border-input bg-white px-3.5 py-1.5 text-xs font-semibold text-foreground/70 peer-checked:border-brand-orange peer-checked:bg-orange-50 peer-checked:text-brand-orange">
                {d.common.homeoffice}
              </span>
            </label>
            <button type="submit" className="ml-auto rounded-full bg-primary px-5 py-1.5 text-xs font-bold text-primary-foreground hover:bg-primary/90">
              {d.jobsPage.filtern}
            </button>
          </div>
        </form>
      </section>

      {/* results */}
      <section className="container py-6">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm font-semibold text-foreground">{results.length} {d.common.results}</p>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-muted-foreground">{d.jobsPage.sortierung}</span>
            <Link href={buildQuery({ sort: "neu", seite: "1" })} className={sort !== "alt" ? "font-bold text-brand-orange" : "text-foreground/70 hover:text-foreground"}>{d.jobsPage.neueste}</Link>
            <span className="text-border">|</span>
            <Link href={buildQuery({ sort: "alt", seite: "1" })} className={sort === "alt" ? "font-bold text-brand-orange" : "text-foreground/70 hover:text-foreground"}>{d.jobsPage.aelteste}</Link>
          </div>
        </div>

        {pageJobs.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-card p-8 text-center">
            <p className="font-semibold text-foreground">{d.jobsPage.emptyTitle}</p>
            <p className="mt-1 text-sm text-muted-foreground">{d.jobsPage.emptyText}</p>
            <Link href="/jobs" className="mt-4 inline-block rounded-full bg-primary px-5 py-2 text-xs font-bold text-primary-foreground">
              {d.jobsPage.reset}
            </Link>
          </div>
        ) : (
          <ul className="flex flex-col gap-3">
            {pageJobs.map((job) => (
              <JobCard key={job.slug} job={job} />
            ))}
          </ul>
        )}

        {/* pagination */}
        {totalPages > 1 && (
          <nav aria-label="Seitennavigation" className="mt-6 flex items-center justify-center gap-2">
            {page > 1 ? (
              <Link href={buildQuery({ seite: String(page - 1) })} className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-foreground hover:border-brand-orange">
                <ChevronLeft className="h-4 w-4" />
              </Link>
            ) : (
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-muted-foreground/40">
                <ChevronLeft className="h-4 w-4" />
              </span>
            )}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <Link
                key={n}
                href={buildQuery({ seite: String(n) })}
                aria-current={n === page ? "page" : undefined}
                className={
                  n === page
                    ? "flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground"
                    : "flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-sm font-semibold text-foreground hover:border-brand-orange"
                }
              >
                {n}
              </Link>
            ))}
            {page < totalPages ? (
              <Link href={buildQuery({ seite: String(page + 1) })} className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-foreground hover:border-brand-orange">
                <ChevronRight className="h-4 w-4" />
              </Link>
            ) : (
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-white text-muted-foreground/40">
                <ChevronRight className="h-4 w-4" />
              </span>
            )}
          </nav>
        )}
      </section>
    </>
  );
}
