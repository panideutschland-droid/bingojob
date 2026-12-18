"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, UserPlus, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { LocaleSwitcher } from "@/i18n/locale-switcher";
import { useLocale } from "@/i18n/locale-provider";
import { cn } from "@/lib/utils";

export function SiteHeader({ loggedIn = false }: { loggedIn?: boolean }) {
  const [open, setOpen] = useState(false);
  const { d } = useLocale();

  const NAV_ITEMS = [
    { href: "/", label: d.nav.start },
    { href: "/jobs", label: d.nav.jobs },
    { href: "/talente", label: d.nav.talente },
    { href: "/unternehmen", label: d.nav.unternehmen },
    { href: "/ratgeber", label: d.nav.ratgeber },
    { href: "/kontakt", label: d.nav.kontakt },
  ];

  return (
    <header className="relative bg-navy">
      {/* white ellipse behind the logo, bleeding into the hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-16 left-[-7rem] h-44 w-[26rem] rounded-[50%] bg-white sm:left-[-5rem] lg:left-[-6rem] lg:w-[21rem]"
      />
      <div className="container relative z-10 flex h-16 items-center justify-between gap-3 sm:h-20">
        <Logo variant="dark" className="pt-1" />

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/80 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LocaleSwitcher />
          <Link
            href={loggedIn ? "/konto" : "/login"}
            className="hidden text-sm font-medium text-white/80 transition-colors hover:text-white sm:block"
          >
            {loggedIn ? d.nav.account : d.nav.login}
          </Link>
          {!loggedIn && (
            <Link
              href="/registrieren"
              className={cn(buttonVariants({ size: "sm" }), "sm:h-10 sm:px-5")}
            >
              <UserPlus />
              {d.nav.register}
            </Link>
          )}
          <button
            type="button"
            aria-label={open ? d.nav.menuClose : d.nav.menuOpen}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-white hover:bg-white/10 lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* mobile dropdown */}
      <div
        className={cn(
          "absolute inset-x-0 top-full z-40 border-t border-white/10 bg-navy shadow-xl lg:hidden",
          open ? "block" : "hidden"
        )}
      >
        <nav className="container flex flex-col py-2">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-white/5 py-3 text-sm font-medium text-white/85 last:border-0 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={loggedIn ? "/konto" : "/login"}
            onClick={() => setOpen(false)}
            className="py-3 text-sm font-medium text-brand-orange"
          >
            {loggedIn ? d.nav.account : d.nav.login}
          </Link>
        </nav>
      </div>
    </header>
  );
}
