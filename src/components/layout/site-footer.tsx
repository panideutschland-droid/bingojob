"use client";

import Link from "next/link";
import { Logo } from "@/components/logo";
import { SITE_EMAIL } from "@/lib/legal";
import { useLocale } from "@/i18n/locale-provider";

export function SiteFooter() {
  const { d } = useLocale();

  return (
    // extra bottom padding keeps content above the fixed mobile nav
    <footer className="border-t border-white/10 bg-navy pb-20 lg:pb-0">
      <div className="container flex flex-col items-center gap-3 py-5 text-center sm:flex-row sm:justify-between sm:text-left">
        <Logo variant="light" />
        <div className="text-center sm:text-left">
          <p className="text-xs text-white/60">{d.footer.tagline}</p>
          <a
            href={`mailto:${SITE_EMAIL}`}
            className="mt-0.5 block text-xs text-white/50 hover:text-white"
          >
            {SITE_EMAIL}
          </a>
        </div>
        <nav className="flex items-center gap-4 text-xs text-white/70">
          <Link href="/impressum" className="hover:text-white">
            {d.legal.impressum}
          </Link>
          <span aria-hidden className="text-white/30">
            |
          </span>
          <Link href="/datenschutz" className="hover:text-white">
            {d.legal.datenschutz}
          </Link>
          <span aria-hidden className="text-white/30">
            |
          </span>
          <Link href="/agb" className="hover:text-white">
            {d.legal.agb}
          </Link>
        </nav>
      </div>
    </footer>
  );
}
