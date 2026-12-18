// Pricing model for BinGoJob (bingowork.de).
// Deliberately low end of German job-board norms:
// seekers stay cheap (they are the supply side – keep barriers low),
// employers pay more (StepStone ~€500/ad, Indeed ~€150+/mo sponsored).

export type BillingCycle = 1 | 2 | 3; // renewal every N months
export type SeekerPlan = "free" | "pro";
export type EmployerPlan = "basis" | "pro";

export const FREE_MONTH = true; // launch offer: 1st month free on paid plans

// EUR per billing cycle (2- and 3-month cycles include a discount)
export const SEEKER_PRICES: Record<SeekerPlan, Record<BillingCycle, number>> = {
  free: { 1: 0, 2: 0, 3: 0 },
  pro: { 1: 2.9, 2: 4.9, 3: 6.9 },
};

export const EMPLOYER_PRICES: Record<
  EmployerPlan,
  Record<BillingCycle, number>
> = {
  basis: { 1: 19, 2: 34, 3: 49 },
  pro: { 1: 39, 2: 69, 3: 99 }, // includes homepage placement ("Top-Jobs")
};

export function priceFor(
  role: "seeker" | "employer",
  plan: string,
  cycle: BillingCycle
): number {
  if (role === "seeker") {
    return SEEKER_PRICES[plan as SeekerPlan]?.[cycle] ?? 0;
  }
  return EMPLOYER_PRICES[plan as EmployerPlan]?.[cycle] ?? 0;
}

export function formatPrice(eur: number, locale: string): string {
  return new Intl.NumberFormat(locale === "en" ? "en-IE" : "de-DE", {
    style: "currency",
    currency: "EUR",
  }).format(eur);
}
