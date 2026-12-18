import type { Metadata } from "next";
import { Briefcase, ChevronDown, MapPin, Search, ShieldCheck } from "lucide-react";
import { TalentCard } from "@/components/talents/talent-card";
import { DEMO_TALENTS, EMPLOYMENT_TYPES } from "@/lib/demo-data";

export const metadata: Metadata = {
  title: "Talente entdecken",
  description:
    "Der Talentpool von BinGoJob: Finden Sie qualifizierte Fachkräfte nach Fähigkeiten, Nachweisen und Verfügbarkeit – statt nur auf Bewerbungen zu warten.",
};

export default async function TalentePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const q = String(sp.q ?? "").trim().toLowerCase();
  const ort = String(sp.ort ?? "").trim().toLowerCase();
  const typ = String(sp.typ ?? "");

  const results = DEMO_TALENTS.filter((t) => {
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
            Für Unternehmen
          </p>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
            Talente entdecken
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
            Bei BinGoJob drehen wir den Spieß um: Statt nur auf Bewerbungen zu
            warten, finden Sie hier aktiv die passenden Fachkräfte – nach
            Fähigkeiten, Nachweisen und Verfügbarkeit.
          </p>
        </div>
      </section>

      <section className="container -mt-0 pt-5">
        {/* filters */}
        <form action="/talente" className="rounded-2xl border border-border bg-card p-4 shadow-sm">
          <div className="grid gap-2.5 sm:grid-cols-3">
            <label className={fieldCls}>
              <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
              <input type="text" name="q" defaultValue={q} placeholder="Fähigkeit oder Beruf, z. B. React" className={inputCls} />
            </label>
            <label className={fieldCls}>
              <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" />
              <input type="text" name="ort" defaultValue={ort} placeholder="Ort" className={inputCls} />
            </label>
            <label className={fieldCls}>
              <Briefcase className="h-4 w-4 shrink-0 text-muted-foreground" />
              <select name="typ" defaultValue={typ} className="w-full appearance-none bg-transparent text-sm outline-none">
                <option value="">Jede Arbeitszeit</option>
                {EMPLOYMENT_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
            </label>
          </div>
          <button type="submit" className="mt-3 w-full rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary/90 sm:w-auto">
            Talente finden
          </button>
        </form>

        {/* privacy notice */}
        <div className="mt-4 flex gap-3 rounded-xl border border-brand-green/30 bg-emerald-50 p-4">
          <ShieldCheck className="h-5 w-5 shrink-0 text-brand-green" />
          <p className="text-xs leading-relaxed text-foreground/75">
            <strong className="text-foreground">Datenschutz zuerst:</strong>{" "}
            Profile werden anonymisiert angezeigt. Vollständige Profile und
            Kontaktdaten sehen Sie erst als verifiziertes Unternehmen – und nur,
            wenn das Talent Ihrer Anfrage zustimmt.
          </p>
        </div>
      </section>

      {/* results */}
      <section className="container py-6">
        <p className="mb-4 text-sm font-semibold text-foreground">
          {results.length} {results.length === 1 ? "Talent" : "Talente"}
          <span className="ml-2 rounded bg-muted px-1.5 py-0.5 text-[0.65rem] font-medium uppercase text-muted-foreground">
            Demo-Daten
          </span>
        </p>
        {results.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-card p-8 text-center">
            <p className="font-semibold text-foreground">Keine Talente gefunden.</p>
            <p className="mt-1 text-sm text-muted-foreground">Passen Sie Ihre Suche an.</p>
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
