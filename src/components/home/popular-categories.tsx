import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { DEMO_CATEGORIES } from "@/lib/demo-data";

export function PopularCategories() {
  return (
    <section className="container pt-6">
      <SectionHeading
        title="Beliebte Branchen"
        linkHref="/jobs"
        linkLabel="Alle Kategorien"
      />
      <div className="grid grid-flow-col auto-cols-[9rem] gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:auto-cols-[10rem] lg:grid-flow-row lg:auto-cols-auto lg:grid-cols-5 lg:overflow-visible">
        {DEMO_CATEGORIES.map(({ name, slug, icon: Icon, jobCount }) => (
          <Link
            key={slug}
            href={`/jobs?kategorie=${encodeURIComponent(name)}`}
            className="rounded-xl border border-border bg-card p-4 text-center shadow-sm transition-shadow hover:shadow-md"
          >
            <Icon className="mx-auto h-8 w-8 text-navy" strokeWidth={1.6} />
            <p className="mt-2 text-xs font-bold leading-tight text-foreground">
              {name}
            </p>
            <p className="mt-0.5 text-[0.65rem] text-muted-foreground">
              ({jobCount.toLocaleString("de-DE")})
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
