"use client";

import Link from "next/link";
import { useState } from "react";
import { BriefcaseBusiness, Check, CheckCircle2, FileCheck2, Upload, UserRound } from "lucide-react";
import { ConsentCheckbox } from "@/components/forms/consent-checkbox";
import { EMPLOYMENT_TYPES } from "@/lib/demo-data";
import { formatPrice, priceFor, type BillingCycle } from "@/lib/pricing";
import { useLocale } from "@/i18n/locale-provider";
import { cn } from "@/lib/utils";

const inputCls =
  "w-full rounded-xl border border-input bg-white px-3.5 py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20";

type Role = "seeker" | "employer";
type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string; fieldErrors?: Record<string, string[]> };

export function RegisterForm() {
  const { d, locale } = useLocale();
  const [role, setRole] = useState<Role>("seeker");
  const [plan, setPlan] = useState<string>("free");
  const [cycle, setCycle] = useState<BillingCycle>(1);
  const [cvName, setCvName] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ kind: "sending" });
    const form = e.currentTarget;
    const fd = new FormData(form);
    fd.set("role", role);
    fd.set("plan", plan);
    fd.set("billingCycle", String(cycle));
    const res = await fetch("/api/register", { method: "POST", body: fd });
    const json = await res.json();
    if (res.ok) {
      setStatus({ kind: "success", message: json.message });
      form.reset();
      setCvName("");
    } else {
      setStatus({ kind: "error", message: json.error, fieldErrors: json.fieldErrors });
    }
  }

  const err = status.kind === "error" ? status.fieldErrors : undefined;
  const first = (k: string) => err?.[k]?.[0];

  if (status.kind === "success") {
    return (
      <div className="rounded-2xl border border-brand-green/30 bg-emerald-50 p-6 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-brand-green" />
        <h2 className="mt-3 font-display text-lg font-extrabold text-navy">
          {d.register.successTitle}
        </h2>
        <p className="mt-2 text-sm text-foreground/75">{status.message}</p>
        <p className="mt-3 text-xs text-muted-foreground">
          {d.register.successNote}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
      {/* role toggle */}
      <div className="grid grid-cols-2 gap-2 rounded-xl bg-muted p-1.5">
        <button
          type="button"
          onClick={() => {
            setRole("seeker");
            setPlan("free");
          }}
          className={cn(
            "flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-xs font-bold transition-colors sm:text-sm",
            role === "seeker" ? "bg-white text-navy shadow" : "text-muted-foreground hover:text-foreground"
          )}
        >
          <UserRound className="h-4 w-4" />
          {d.register.seekerTab}
        </button>
        <button
          type="button"
          onClick={() => {
            setRole("employer");
            setPlan("basis");
          }}
          className={cn(
            "flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-xs font-bold transition-colors sm:text-sm",
            role === "employer" ? "bg-white text-navy shadow" : "text-muted-foreground hover:text-foreground"
          )}
        >
          <BriefcaseBusiness className="h-4 w-4" />
          {d.register.employerTab}
        </button>
      </div>

      {/* plan selection */}
      <div className="mt-5">
        <p className="mb-1.5 text-xs font-semibold text-foreground/70">
          {d.plans.title}
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          {(role === "seeker"
            ? ([
                {
                  id: "free",
                  name: d.plans.seeker.freeName,
                  features: d.plans.seeker.freeFeatures,
                },
                {
                  id: "pro",
                  name: d.plans.seeker.proName,
                  features: d.plans.seeker.proFeatures,
                },
              ] as const)
            : ([
                {
                  id: "basis",
                  name: d.plans.employer.basisName,
                  features: d.plans.employer.basisFeatures,
                },
                {
                  id: "pro",
                  name: d.plans.employer.proName,
                  features: d.plans.employer.proFeatures,
                },
              ] as const)
          ).map((p) => {
            const price = priceFor(role, p.id, cycle);
            const free = price === 0;
            return (
              <label key={p.id} className="cursor-pointer">
                <input
                  type="radio"
                  name="planRadio"
                  checked={plan === p.id}
                  onChange={() => setPlan(p.id)}
                  className="peer sr-only"
                />
                <span
                  className={cn(
                    "block h-full rounded-xl border p-3.5 transition-colors peer-checked:border-brand-orange peer-checked:bg-orange-50/60 peer-checked:ring-2 peer-checked:ring-brand-orange/20",
                    "border-input bg-white"
                  )}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-navy">{p.name}</span>
                    {free ? (
                      <span className="text-sm font-bold text-brand-green">
                        {d.plans.seeker.freePrice}
                      </span>
                    ) : (
                      <span className="text-sm font-bold text-brand-orange">
                        {formatPrice(price, locale)}
                        <span className="text-[0.65rem] font-normal text-muted-foreground">
                          {" "}
                          {d.plans.perCycle(cycle)}
                        </span>
                      </span>
                    )}
                  </span>
                  {!free && (
                    <span className="mt-1 inline-block rounded-full bg-brand-green/10 px-2 py-0.5 text-[0.65rem] font-semibold text-brand-green">
                      {d.plans.freeBadge}
                    </span>
                  )}
                  <span className="mt-2 block space-y-1">
                    {p.features.map((f) => (
                      <span
                        key={f}
                        className="flex items-start gap-1.5 text-[0.7rem] leading-snug text-foreground/75"
                      >
                        <Check className="mt-0.5 h-3 w-3 shrink-0 text-brand-green" />
                        {f}
                      </span>
                    ))}
                  </span>
                </span>
              </label>
            );
          })}
        </div>

        {priceFor(role, plan, cycle) > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-3 rounded-xl bg-muted/60 p-3">
            <label
              htmlFor="billingCycle"
              className="text-xs font-semibold text-foreground/70"
            >
              {d.plans.cycleLabel}:
            </label>
            <select
              id="billingCycle"
              value={cycle}
              onChange={(e) => setCycle(Number(e.target.value) as BillingCycle)}
              className="rounded-lg border border-input bg-white px-2.5 py-1.5 text-xs text-foreground outline-none focus:border-brand-orange"
            >
              <option value={1}>{d.plans.cycle1}</option>
              <option value={2}>{d.plans.cycle2}</option>
              <option value={3}>{d.plans.cycle3}</option>
            </select>
            <span className="text-xs text-muted-foreground">
              {formatPrice(priceFor(role, plan, cycle), locale)}{" "}
              {d.plans.perCycle(cycle)}
            </span>
          </div>
        )}
        <p className="mt-2 text-[0.65rem] text-muted-foreground">
          {d.plans.note}
        </p>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {role === "seeker" ? (
          <>
            <div>
              <input name="firstName" placeholder={d.register.firstName} required className={inputCls} />
              {first("firstName") && <p className="mt-1 text-xs text-destructive">{first("firstName")}</p>}
            </div>
            <div>
              <input name="lastName" placeholder={d.register.lastName} required className={inputCls} />
              {first("lastName") && <p className="mt-1 text-xs text-destructive">{first("lastName")}</p>}
            </div>
            <div className="sm:col-span-2">
              <input name="headline" placeholder={d.register.headline} required className={inputCls} />
              {first("headline") && <p className="mt-1 text-xs text-destructive">{first("headline")}</p>}
            </div>
            <div>
              <label htmlFor="birthDate" className="mb-1 block text-xs font-semibold text-foreground/70">
                {d.register.birthDate}
              </label>
              <input id="birthDate" type="date" name="birthDate" max={new Date().toISOString().slice(0, 10)} className={inputCls} />
              {first("birthDate") && <p className="mt-1 text-xs text-destructive">{first("birthDate")}</p>}
            </div>
            <div>
              <label htmlFor="gender" className="mb-1 block text-xs font-semibold text-foreground/70">
                {d.register.gender}
              </label>
              <select id="gender" name="gender" className={inputCls}>
                <option value="">{d.register.genderChoose}</option>
                <option value="maennlich">{d.register.genderM}</option>
                <option value="weiblich">{d.register.genderF}</option>
                <option value="divers">{d.register.genderD}</option>
                <option value="keine-angabe">{d.register.genderNA}</option>
              </select>
            </div>
            <div>
              <input name="city" placeholder={d.register.city} required className={inputCls} />
              {first("city") && <p className="mt-1 text-xs text-destructive">{first("city")}</p>}
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-input bg-white px-3.5">
              <input type="checkbox" name="remotePreferred" value="true" id="remote" className="h-4 w-4 accent-[#FF6900]" />
              <label htmlFor="remote" className="text-sm text-foreground/80">{d.register.remotePreferred}</label>
            </div>
            {/* desired employment types – multi select */}
            <div className="sm:col-span-2">
              <p className="mb-1.5 text-xs font-semibold text-foreground/70">
                {d.register.desiredTypes}{" "}
                <span className="font-normal text-muted-foreground">{d.register.multiNote}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {EMPLOYMENT_TYPES.map((t) => (
                  <label key={t} className="cursor-pointer">
                    <input type="checkbox" name="desiredJobTypes" value={t} className="peer sr-only" />
                    <span className="inline-block rounded-full border border-input bg-white px-4 py-2 text-xs font-semibold text-foreground/70 peer-checked:border-brand-orange peer-checked:bg-orange-50 peer-checked:text-brand-orange">
                      {d.types[t]}
                    </span>
                  </label>
                ))}
              </div>
              {first("desiredJobTypes") && <p className="mt-1 text-xs text-destructive">{first("desiredJobTypes")}</p>}
            </div>
            <div className="sm:col-span-2">
              <textarea
                name="skills"
                placeholder={d.register.skills}
                required
                rows={2}
                className={inputCls}
              />
              {first("skills") && <p className="mt-1 text-xs text-destructive">{first("skills")}</p>}
              <p className="mt-1 text-[0.65rem] text-muted-foreground">
                {d.register.skillsHint}
              </p>
            </div>
            {/* Lebenslauf upload */}
            <div className="sm:col-span-2">
              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-input bg-white px-3.5 py-3 text-sm text-foreground/80 transition-colors hover:border-brand-orange">
                <Upload className="h-5 w-5 shrink-0 text-muted-foreground" />
                <span className="min-w-0 flex-1 truncate">
                  {cvName || d.register.cvUpload}
                </span>
                {cvName && <FileCheck2 className="h-4 w-4 shrink-0 text-brand-green" />}
                <input
                  type="file"
                  name="lebenslauf"
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  className="sr-only"
                  onChange={(e) => setCvName(e.target.files?.[0]?.name ?? "")}
                />
              </label>
              {first("lebenslauf") && <p className="mt-1 text-xs text-destructive">{first("lebenslauf")}</p>}
              <p className="mt-1 text-[0.65rem] text-muted-foreground">
                {d.register.cvHint}
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="sm:col-span-2">
              <input name="companyName" placeholder={d.register.companyName} required className={inputCls} />
              {first("companyName") && <p className="mt-1 text-xs text-destructive">{first("companyName")}</p>}
            </div>
            <div>
              <input name="contactName" placeholder={d.register.contactName} required className={inputCls} />
              {first("contactName") && <p className="mt-1 text-xs text-destructive">{first("contactName")}</p>}
            </div>
            <div>
              <input name="city" placeholder={d.register.companyCity} required className={inputCls} />
              {first("city") && <p className="mt-1 text-xs text-destructive">{first("city")}</p>}
            </div>
          </>
        )}

        <div>
          <input type="email" name="email" placeholder={d.register.email} required className={inputCls} />
          {first("email") && <p className="mt-1 text-xs text-destructive">{first("email")}</p>}
        </div>
        <div>
          <input type="password" name="password" placeholder={d.register.password} required minLength={8} className={inputCls} />
          {first("password") && <p className="mt-1 text-xs text-destructive">{first("password")}</p>}
        </div>
      </div>

      {/* required legal consents – before submitting */}
      <div className="mt-5 space-y-3">
        <ConsentCheckbox name="consentTerms" error={first("consentTerms")}>
          {d.legal.termsPrivacy}{" "}
          <Link href="/datenschutz" className="font-semibold text-brand-orange hover:underline">
            {d.legal.datenschutz}
          </Link>{" "}
          ·{" "}
          <Link href="/agb" className="font-semibold text-brand-orange hover:underline">
            {d.legal.agb}
          </Link>
        </ConsentCheckbox>
        {role === "seeker" ? (
          <ConsentCheckbox name="consentPublicProfile" error={first("consentPublicProfile")}>
            {d.legal.talentPublic}
          </ConsentCheckbox>
        ) : (
          <ConsentCheckbox name="consentCompanyPublic" error={first("consentCompanyPublic")}>
            {d.legal.companyPublic}
          </ConsentCheckbox>
        )}
      </div>

      {/* optional opt-ins – never required (GDPR: consent must be voluntary) */}
      <div className="mt-3 space-y-3">
        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-dashed border-input bg-white p-3.5 has-[:checked]:border-brand-orange has-[:checked]:bg-orange-50/50">
          <input type="checkbox" name="consentNewsletter" value="true" className="mt-0.5 h-4 w-4 shrink-0 accent-[#FF6900]" />
          <span className="text-xs leading-relaxed text-foreground/80">{d.legal.newsletter}</span>
        </label>
        {role === "seeker" && (
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-dashed border-input bg-white p-3.5 has-[:checked]:border-brand-orange has-[:checked]:bg-orange-50/50">
            <input type="checkbox" name="consentForwarding" value="true" className="mt-0.5 h-4 w-4 shrink-0 accent-[#FF6900]" />
            <span className="text-xs leading-relaxed text-foreground/80">{d.legal.forwarding}</span>
          </label>
        )}
      </div>

      {status.kind === "error" && !err && (
        <p role="alert" className="mt-3 text-sm font-medium text-destructive">
          {status.message}
        </p>
      )}

      <button
        type="submit"
        disabled={status.kind === "sending"}
        className="mt-5 w-full rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow transition-colors hover:bg-primary/90 disabled:opacity-60"
      >
        {status.kind === "sending"
          ? d.register.sending
          : role === "seeker"
            ? d.register.submitSeeker
            : d.register.submitEmployer}
      </button>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        {d.register.already}{" "}
        <Link href="/login" className="font-semibold text-brand-orange hover:underline">
          {d.nav.login}
        </Link>
      </p>
    </form>
  );
}
