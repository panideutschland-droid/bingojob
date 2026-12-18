"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { useLocale } from "@/i18n/locale-provider";
import { cn } from "@/lib/utils";

export function SeekerBanner() {
  const { d } = useLocale();

  return (
    <section className="container py-8">
      <div className="overflow-hidden rounded-2xl bg-brand-orange text-white">
        <div className="max-w-lg p-6 sm:p-10">
          <p className="font-display text-xs font-bold uppercase tracking-widest text-white/80">
            {d.seekerBanner.title}
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
            {d.seekerBanner.headline}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/85">
            {d.seekerBanner.text}
          </p>
          <Link
            href="/registrieren"
            className={cn(
              buttonVariants(),
              "mt-6 bg-white text-brand-orange hover:bg-white/90"
            )}
          >
            {d.seekerBanner.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
