import type { Metadata } from "next";
import { Briefcase, ChevronDown, MapPin, Search, ShieldCheck } from "lucide-react";
import { TalentCard } from "@/components/talents/talent-card";
import { EMPLOYMENT_TYPES } from "@/lib/demo-data";
import { getTalents } from "@/lib/data";
import { getDictionary, getLocale } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const d = await getDictionary();
  return {
    title: d.talentePage.title,
    description: d.talentePage.intro,
  };
}

export default async function TalentePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const d = await getDictionary();
  const locale = await getLocale();
  const allTalents = await getTalents(locale);
  const sp = await searchParams;
  const q = String(sp.q ?? "").trim().toLowerCase();
  const ort = String(sp.ort ?? "").trim().toLowerCase();
  const typ = String(sp.typ ?? "");

  const results = allTalents.filter((t) => {
    if (q) {
      const haystack = [t.headline, ...t.skills].join(" ").toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    if (ort && !t.city.toLowerCase().includes(ort)) return false;
    if (typ && t.desiredType !== typ) return false;
    return true;
  });

  const fieldCls =
    "flex items-center gap-2.5 rounded-xl border border-input bg-white px-3.5 py-2.5";
  const inputCls =
    "w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground";

  return (
    <>
      <section className="bg-navy py-10">
        <div className="container max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-orange">
            {d.talentePage.kicker}
          </p>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
            {d.talentePage.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
            {d.talentePage.intro}
          </p>
        </div>
      </section>

      <section className="container -mt-0 pt-5">
        {/* filters */}
        <form action="/talente" className="rounded-2xl border border-border bg-card p-4 shadow-sm">
          <div className="grid gap-2.5 sm:grid-cols-3">
            <label className={fieldCls}>
              <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
              <input type="text" name="q" defaultValue={q} placeholder={d.talentePage.phSkill} className={inputCls} />
            </label>
            <label className={fieldCls}>
              <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" />
              <input type="text" name="ort" defaultValue={ort} placeholder={d.talentePage.phOrt} className={inputCls} />
            </label>
            <label className={fieldCls}>
              <Briefcase className="h-4 w-4 shrink-0 text-muted-foreground" />
              <select name="typ" defaultValue={typ} className="w-full appearance-none bg-transparent text-sm outline-none">
                <option value="">{d.talentePage.anyType}</option>
                {EMPLOYMENT_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
            </label>
          </div>
          <button type="submit" className="mt-3 w-full rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90 sm:w-auto">
            {d.talentePage.submit}
          </button>
        </form>

        {/* privacy notice */}
        <div className="mt-4 flex gap-3 rounded-xl border border-brand-green/30 bg-emerald-50 p-4">
          <ShieldCheck className="h-5 w-5 shrink-0 text-brand-green" />
          <p className="text-xs leading-relaxed text-foreground/75">
            <strong className="text-foreground">{d.talentePage.privacyTitle}</strong>{" "}
            {d.talentePage.privacyText}
          </p>
        </div>
      </section>

      {/* results */}
      <section className="container py-6">
        <p className="mb-4 text-sm font-semibold text-foreground">
          {results.length}{" "}
          {results.length === 1
            ? d.talentePage.talentSingular
            : d.talentePage.talentPlural}
          <span className="ml-2 rounded bg-muted px-1.5 py-0.5 text-[0.65rem] font-medium uppercase text-muted-foreground">
            {d.common.demoData}
          </span>
        </p>
        {results.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-card p-8 text-center">
            <p className="font-semibold text-foreground">{d.talentePage.emptyTitle}</p>
            <p className="mt-1 text-sm text-muted-foreground">{d.talentePage.emptyText}</p>
          </div>
        ) : (
          <ul className="grid gap-3 lg:grid-cols-2">
            {results.map((t) => (
              <TalentCard key={t.id} talent={t} />
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
