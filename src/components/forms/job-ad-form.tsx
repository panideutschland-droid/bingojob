"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { ConsentCheckbox } from "@/components/forms/consent-checkbox";
import { CONSENT_JOB_AD_PUBLIC } from "@/lib/legal";
import { DEMO_CATEGORIES, EMPLOYMENT_TYPES } from "@/lib/demo-data";

const inputCls =
  "w-full rounded-xl border border-input bg-white px-3.5 py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string; fieldErrors?: Record<string, string[]> };

export function JobAdForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ kind: "sending" });
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const res = await fetch("/api/job-ads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (res.ok) {
      setStatus({ kind: "success", message: json.message });
      form.reset();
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
        <h2 className="mt-3 font-display text-lg font-extrabold text-navy">Anzeige erhalten!</h2>
        <p className="mt-2 text-sm text-foreground/75">{status.message}</p>
        <p className="mt-3 text-xs text-muted-foreground">
          (Demo – das Arbeitgeber-Dashboard folgt in Phase 6.)
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
      <h2 className="font-display text-lg font-extrabold text-navy">Jobanzeige schalten</h2>
      <p className="mt-1 text-xs text-muted-foreground">
        Felder mit * sind Pflichtfelder.
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <input name="title" placeholder="Jobtitel, z. B. Softwareentwickler (m/w/d) *" required className={inputCls} />
          {first("title") && <p className="mt-1 text-xs text-destructive">{first("title")}</p>}
        </div>
        <div>
          <input name="companyName" placeholder="Unternehmensname *" required className={inputCls} />
          {first("companyName") && <p className="mt-1 text-xs text-destructive">{first("companyName")}</p>}
        </div>
        <label className="relative block">
          <select name="category" required defaultValue="" className={`${inputCls} appearance-none pr-9`}>
            <option value="" disabled>Kategorie wählen *</option>
            {DEMO_CATEGORIES.map((c) => (
              <option key={c.slug} value={c.name}>{c.name}</option>
            ))}
          </select>
          {first("category") && <p className="mt-1 text-xs text-destructive">{first("category")}</p>}
        </label>
        <div>
          <input name="city" placeholder="Ort *" required className={inputCls} />
          {first("city") && <p className="mt-1 text-xs text-destructive">{first("city")}</p>}
        </div>
        <div>
          <input name="postalCode" placeholder="PLZ (optional)" inputMode="numeric" className={inputCls} />
        </div>
        <div className="sm:col-span-2 flex flex-wrap items-center gap-2">
          {EMPLOYMENT_TYPES.map((t) => (
            <label key={t} className="cursor-pointer">
              <input type="radio" name="employmentType" value={t} required className="peer sr-only" />
              <span className="inline-block rounded-full border border-input bg-white px-3.5 py-1.5 text-xs font-semibold text-foreground/70 peer-checked:border-brand-orange peer-checked:bg-orange-50 peer-checked:text-brand-orange">
                {t}
              </span>
            </label>
          ))}
          <label className="ml-auto flex cursor-pointer items-center gap-2 text-xs font-semibold text-foreground/70">
            <input type="checkbox" name="remote" value="true" className="h-4 w-4 accent-[#FF6900]" />
            Homeoffice möglich
          </label>
        </div>
        <div className="sm:col-span-2">
          <textarea
            name="description"
            placeholder="Beschreibung der Stelle (Aufgaben, Anforderungen, Benefits) *"
            required
            minLength={20}
            rows={4}
            className={inputCls}
          />
          {first("description") && <p className="mt-1 text-xs text-destructive">{first("description")}</p>}
        </div>
        <div className="sm:col-span-2">
          <input type="email" name="contactEmail" placeholder="E-Mail für Bewerbungen *" required className={inputCls} />
          {first("contactEmail") && <p className="mt-1 text-xs text-destructive">{first("contactEmail")}</p>}
        </div>
      </div>

      {/* required legal consent before submitting the ad */}
      <div className="mt-5">
        <ConsentCheckbox name="consentJobAdPublic" error={first("consentJobAdPublic")}>
          {CONSENT_JOB_AD_PUBLIC}
        </ConsentCheckbox>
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
        {status.kind === "sending" ? "Wird gesendet …" : "Anzeige veröffentlichen"}
      </button>
    </form>
  );
}
