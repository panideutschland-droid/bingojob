"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Building2, Home, Phone, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const ITEMS = [
  { href: "/", label: "Start", icon: Home },
  { href: "/jobs", label: "Jobs", icon: Search },
  { href: "/unternehmen", label: "Unternehmen", icon: Building2 },
  { href: "/ratgeber", label: "Ratgeber", icon: BookOpen },
  { href: "/kontakt", label: "Kontakt", icon: Phone },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Hauptnavigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_12px_rgba(11,23,51,0.08)] lg:hidden"
    >
      <div className="grid grid-cols-5">
        {ITEMS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex flex-col items-center gap-1 py-2 text-[0.65rem] font-medium",
                active ? "text-brand-orange" : "text-foreground/60"
              )}
            >
              <Icon
                className={cn("h-5 w-5", active && "fill-brand-orange/15")}
                strokeWidth={active ? 2.4 : 2}
              />
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
