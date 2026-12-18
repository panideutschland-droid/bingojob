import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export function SeekerBanner() {
  return (
    <section className="container pb-8">
      <div className="relative overflow-hidden rounded-2xl border border-brand-orange/30 bg-orange-50 shadow-sm">
        <div className="relative z-10 max-w-[75%] p-5 sm:max-w-[60%] sm:p-7">
          <div className="flex items-center gap-3">
            <span className="rounded-lg bg-primary p-2 text-primary-foreground">
              <Sparkles className="h-5 w-5" />
            </span>
            <h2 className="font-display text-base font-extrabold text-navy sm:text-lg">
              Für Jobsuchende
            </h2>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-foreground/75 sm:text-sm">
            Lassen Sie sich finden: Erstellen Sie Ihr Talentprofil mit Fähigkeiten
            und Nachweisen – Unternehmen kommen auf Sie zu.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Link
              href="/registrieren"
              className="inline-flex items-center gap-2 rounded-lg bg-secondary px-4 py-2.5 text-xs font-bold text-secondary-foreground shadow transition-colors hover:bg-secondary/90 sm:text-sm"
            >
              Jetzt Talentprofil erstellen
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/talente"
              className="text-xs font-bold text-brand-orange hover:underline sm:text-sm"
            >
              So funktioniert der Talentpool
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
