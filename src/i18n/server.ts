import { cookies } from "next/headers";
import {
  dictionaries,
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  type Locale,
} from "./dictionaries";

export async function getLocale(): Promise<Locale> {
  const store = await cookies();
  const v = store.get(LOCALE_COOKIE)?.value;
  return v === "en" ? "en" : DEFAULT_LOCALE;
}

export async function getDictionary() {
  return dictionaries[await getLocale()];
}
