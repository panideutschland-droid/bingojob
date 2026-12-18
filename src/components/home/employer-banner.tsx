import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2 } from "lucide-react";

export function EmployerBanner() {
  return (
    <section className="container py-8">
      <div className="relative overflow-hidden rounded-2xl bg-navy shadow-lg">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 w-1/2 sm:w-[45%]"
        >
          <Image
            src="/assets/employer-buildings.png"
            alt=""
            fill
            sizes="(min-width: 640px) 45vw, 50vw"
            className="object-cover [mask-image:linear-gradient(to_right,transparent,black_45%)]"
          />
        </div>

        <div className="relative z-10 max-w-[65%] p-5 sm:max-w-[55%] sm:p-7">
          <div className="flex items-center gap-3">
            <span className="rounded-lg border border-white/30 p-2 text-white">
              <Building2 className="h-5 w-5" />
            </span>
            <h2 className="font-display text-base font-extrabold text-white sm:text-lg">
              Für Unternehmen
            </h2>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-white/80 sm:text-sm">
            Finden Sie die passenden Talente – schnell und einfach.
          </p>
          <Link
            href="/unternehmen"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-bold text-primary-foreground shadow transition-colors hover:bg-primary/90 sm:text-sm"
          >
            Jetzt Jobanzeige schalten
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
