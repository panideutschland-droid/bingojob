"use client";

import { useLocale } from "./locale-provider";
import { cn } from "@/lib/utils";

export function LocaleSwitcher() {
  const { locale, setLocale } = useLocale();

  return (
    <div
      role="group"
      aria-label="Sprache / Language"
      className="flex items-center overflow-hidden rounded-full border border-white/25 text-[0.7rem] font-bold"
    >
      {(["de", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLocale(l)}
          aria-pressed={locale === l}
          className={cn(
            "px-2.5 py-1 uppercase transition-colors",
            locale === l
              ? "bg-white text-navy"
              : "text-white/70 hover:text-white"
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
