import Link from "next/link";
import { Logo } from "@/components/logo";

export function SiteFooter() {
  return (
    // extra bottom padding keeps content above the fixed mobile nav
    <footer className="border-t border-white/10 bg-navy pb-20 lg:pb-0">
      <div className="container flex flex-col items-center gap-3 py-5 text-center sm:flex-row sm:justify-between sm:text-left">
        <Logo variant="light" />
        <p className="text-xs text-white/60">
          Eine Plattform von Hexfox.media
        </p>
        <nav className="flex items-center gap-4 text-xs text-white/70">
          <Link href="/impressum" className="hover:text-white">
            Impressum
          </Link>
          <span aria-hidden className="text-white/30">
            |
          </span>
          <Link href="/datenschutz" className="hover:text-white">
            Datenschutz
          </Link>
          <span aria-hidden className="text-white/30">
            |
          </span>
          <Link href="/agb" className="hover:text-white">
            AGB
          </Link>
        </nav>
      </div>
    </footer>
  );
}
