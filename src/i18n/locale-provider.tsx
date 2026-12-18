"use client";

import { createContext, useContext, useState } from "react";
import { useRouter } from "next/navigation";
import {
  dictionaries,
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  type Dictionary,
  type Locale,
} from "./dictionaries";

interface LocaleContextValue {
  locale: Locale;
  d: Dictionary;
  setLocale: (locale: Locale) => void;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: DEFAULT_LOCALE,
  d: dictionaries[DEFAULT_LOCALE],
  setLocale: () => {},
});

export function LocaleProvider({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const router = useRouter();

  const setLocale = (next: Locale) => {
    document.cookie = `${LOCALE_COOKIE}=${next};path=/;max-age=31536000;samesite=lax`;
    setLocaleState(next);
    router.refresh(); // re-render server components with the new locale
  };

  return (
    <LocaleContext.Provider value={{ locale, d: dictionaries[locale], setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}
