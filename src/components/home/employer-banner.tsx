"use client";

import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { useLocale } from "@/i18n/locale-provider";
import { cn } from "@/lib/utils";

export function EmployerBanner() {
  const { d } = useLocale();

  return (
    <section className="container py-8">
      <div className="relative overflow-hidden rounded-2xl bg-navy text-white">
        <Image
          src="/assets/buildings.png"
          alt=""
          width={520}
          height={340}
          className="absolute inset-y-0 right-0 hidden h-full w-2/5 object-cover opacity-60 [mask-image:linear-gradient(to_right,transparent,black_45%)] sm:block"
        />
        <div className="relative max-w-lg p-6 sm:p-10">
          <p className="font-display text-xs font-bold uppercase tracking-widest text-brand-orange">
            {d.employerBanner.title}
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
            {d.employerBanner.headline}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/75">
            {d.employerBanner.text}
          </p>
          <Link
            href="/unternehmen"
            className={cn(buttonVariants(), "mt-6")}
          >
            {d.employerBanner.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
