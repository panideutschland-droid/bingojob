import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Search, Users } from "lucide-react";
import { JobAdForm } from "@/components/forms/job-ad-form";

export const metadata: Metadata = {
  title: "Für Unternehmen",
  description:
    "Stellenanzeigen schalten und den Talentpool durchsuchen – BinGoJob für Arbeitgeber.",
};

const BENEFITS = [
  {
    icon: Search,
    title: "Talente aktiv finden",
    text: "Durchsuchen Sie anonymisierte Talentprofile nach Fähigkeiten und Nachweisen – statt nur auf Bewerbungen zu warten.",
  },
  {
    icon: Users,
    title: "Direkter Draht",
    text: "Fordern Sie Profile an und kommen Sie mit passenden Kandidat:innen direkt ins Gespräch.",
  },
  {
    icon: BadgeCheck,
    title: "Verifiziert & seriös",
    text: "Geprüfte Unternehmen erhalten ein Verifizierungszeichen und volle Sichtbarkeit.",
  },
];

export default function UnternehmenPage() {
  return (
    <>
      <section className="bg-navy py-10">
        <div className="container max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-orange">
            Für Unternehmen
          </p>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
            Finden Sie die passenden Talente – schnell und einfach.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
            Schalten Sie eine Stellenanzeige oder durchsuchen Sie unseren
            Talentpool nach Fähigkeiten, Nachweisen und Verfügbarkeit.
          </p>
          <Link
            href="/talente"
            className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-orange hover:underline"
          >
            Zum Talentpool
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="container max-w-3xl py-8">
        <div className="grid gap-3 sm:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-xl border border-border bg-card p-4 shadow-sm">
              <Icon className="h-6 w-6 text-brand-orange" />
              <p className="mt-2 text-sm font-bold text-foreground">{title}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container max-w-3xl pb-10">
        <JobAdForm />
      </section>
    </>
  );
}
