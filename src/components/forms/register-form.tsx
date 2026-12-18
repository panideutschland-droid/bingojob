"use client";

import Link from "next/link";
import { useState } from "react";
import { BriefcaseBusiness, CheckCircle2, FileCheck2, Upload, UserRound } from "lucide-react";
import { ConsentCheckbox } from "@/components/forms/consent-checkbox";
import {
  CONSENT_COMPANY_PUBLIC,
  CONSENT_TALENT_PUBLIC,
  CONSENT_TERMS_PRIVACY,
} from "@/lib/legal";
import { EMPLOYMENT_TYPES } from "@/lib/demo-data";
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
  const [role, setRole] = useState<Role>("seeker");
  const [cvName, setCvName] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ kind: "sending" });
    const form = e.currentTarget;
    const fd = new FormData(form);
    fd.set("role", role);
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
          Fast geschafft!
        </h2>
        <p className="mt-2 text-sm text-foreground/75">{status.message}</p>
        <p className="mt-3 text-xs text-muted-foreground">
          (Demo – die Registrierung mit E-Mail-Verifizierung folgt in Phase 4.)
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
          onClick={() => setRole("seeker")}
          className={cn(
            "flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-xs font-bold transition-colors sm:text-sm",
            role === "seeker" ? "bg-white text-navy shadow" : "text-muted-foreground hover:text-foreground"
          )}
        >
          <UserRound className="h-4 w-4" />
          Ich suche einen Job
        </button>
        <button
          type="button"
          onClick={() => setRole("employer")}
          className={cn(
            "flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-xs font-bold transition-colors sm:text-sm",
            role === "employer" ? "bg-white text-navy shadow" : "text-muted-foreground hover:text-foreground"
          )}
        >
          <BriefcaseBusiness className="h-4 w-4" />
          Ich suche Mitarbeiter
        </button>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {role === "seeker" ? (
          <>
            <div>
              <input name="firstName" placeholder="Vorname *" required className={inputCls} />
              {first("firstName") && <p className="mt-1 text-xs text-destructive">{first("firstName")}</p>}
            </div>
            <div>
              <input name="lastName" placeholder="Nachname *" required className={inputCls} />
              {first("lastName") && <p className="mt-1 text-xs text-destructive">{first("lastName")}</p>}
            </div>
            <div className="sm:col-span-2">
              <input name="headline" placeholder="Berufsbezeichnung, z. B. Softwareentwicklerin *" required className={inputCls} />
              {first("headline") && <p className="mt-1 text-xs text-destructive">{first("headline")}</p>}
            </div>
            <div>
              <label htmlFor="birthDate" className="mb-1 block text-xs font-semibold text-foreground/70">
                Geburtsdatum
              </label>
              <input id="birthDate" type="date" name="birthDate" max={new Date().toISOString().slice(0, 10)} className={inputCls} />
              {first("birthDate") && <p className="mt-1 text-xs text-destructive">{first("birthDate")}</p>}
            </div>
            <div>
              <label htmlFor="gender" className="mb-1 block text-xs font-semibold text-foreground/70">
                Geschlecht
              </label>
              <select id="gender" name="gender" className={inputCls}>
                <option value="">Bitte wählen</option>
                <option value="maennlich">männlich</option>
                <option value="weiblich">weiblich</option>
                <option value="divers">divers</option>
                <option value="keine-angabe">keine Angabe</option>
              </select>
            </div>
            <div>
              <input name="city" placeholder="Ort *" required className={inputCls} />
              {first("city") && <p className="mt-1 text-xs text-destructive">{first("city")}</p>}
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-input bg-white px-3.5">
              <input type="checkbox" name="remotePreferred" value="true" id="remote" className="h-4 w-4 accent-[#FF6900]" />
              <label htmlFor="remote" className="text-sm text-foreground/80">Homeoffice bevorzugt</label>
            </div>
            {/* desired employment types – multi select */}
            <div className="sm:col-span-2">
              <p className="mb-1.5 text-xs font-semibold text-foreground/70">
                Gewünschte Arbeitszeit * <span className="font-normal text-muted-foreground">(Mehrfachauswahl möglich)</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {EMPLOYMENT_TYPES.map((t) => (
                  <label key={t} className="cursor-pointer">
                    <input type="checkbox" name="desiredJobTypes" value={t} className="peer sr-only" />
                    <span className="inline-block rounded-full border border-input bg-white px-4 py-2 text-xs font-semibold text-foreground/70 peer-checked:border-brand-orange peer-checked:bg-orange-50 peer-checked:text-brand-orange">
                      {t}
                    </span>
                  </label>
                ))}
              </div>
              {first("desiredJobTypes") && <p className="mt-1 text-xs text-destructive">{first("desiredJobTypes")}</p>}
            </div>
            <div className="sm:col-span-2">
              <textarea
                name="skills"
                placeholder="Ihre Fähigkeiten, z. B. React, TypeScript, Projektmanagement *"
                required
                rows={2}
                className={inputCls}
              />
              {first("skills") && <p className="mt-1 text-xs text-destructive">{first("skills")}</p>}
              <p className="mt-1 text-[0.65rem] text-muted-foreground">
                Fähigkeiten mit Komma trennen. Nachweise/Zertifikate können Sie später im Profil hochladen.
              </p>
            </div>
            {/* Lebenslauf upload */}
            <div className="sm:col-span-2">
              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-input bg-white px-3.5 py-3 text-sm text-foreground/80 transition-colors hover:border-brand-orange">
                <Upload className="h-5 w-5 shrink-0 text-muted-foreground" />
                <span className="min-w-0 flex-1 truncate">
                  {cvName || "Lebenslauf hochladen (PDF, DOC, DOCX – max. 5 MB)"}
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
                Optional. Ihr Lebenslauf wird nur mit Ihrer Einwilligung an verifizierte Unternehmen weitergegeben.
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="sm:col-span-2">
              <input name="companyName" placeholder="Unternehmensname *" required className={inputCls} />
              {first("companyName") && <p className="mt-1 text-xs text-destructive">{first("companyName")}</p>}
            </div>
            <div>
              <input name="contactName" placeholder="Ansprechperson *" required className={inputCls} />
              {first("contactName") && <p className="mt-1 text-xs text-destructive">{first("contactName")}</p>}
            </div>
            <div>
              <input name="city" placeholder="Unternehmensort *" required className={inputCls} />
              {first("city") && <p className="mt-1 text-xs text-destructive">{first("city")}</p>}
            </div>
          </>
        )}

        <div>
          <input type="email" name="email" placeholder="E-Mail-Adresse *" required className={inputCls} />
          {first("email") && <p className="mt-1 text-xs text-destructive">{first("email")}</p>}
        </div>
        <div>
          <input type="password" name="password" placeholder="Passwort (min. 8 Zeichen) *" required minLength={8} className={inputCls} />
          {first("password") && <p className="mt-1 text-xs text-destructive">{first("password")}</p>}
        </div>
      </div>

      {/* required legal consents – before submitting */}
      <div className="mt-5 space-y-3">
        <ConsentCheckbox name="consentTerms" error={first("consentTerms")}>
          {CONSENT_TERMS_PRIVACY}{" "}
          <Link href="/datenschutz" className="font-semibold text-brand-orange hover:underline">
            Datenschutzerklärung
          </Link>{" "}
          ·{" "}
          <Link href="/agb" className="font-semibold text-brand-orange hover:underline">
            AGB
          </Link>
        </ConsentCheckbox>
        {role === "seeker" ? (
          <ConsentCheckbox name="consentPublicProfile" error={first("consentPublicProfile")}>
            {CONSENT_TALENT_PUBLIC}
          </ConsentCheckbox>
        ) : (
          <ConsentCheckbox name="consentCompanyPublic" error={first("consentCompanyPublic")}>
            {CONSENT_COMPANY_PUBLIC}
          </ConsentCheckbox>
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
          ? "Wird gesendet …"
          : role === "seeker"
            ? "Talentprofil erstellen"
            : "Unternehmen registrieren"}
      </button>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Bereits registriert?{" "}
        <Link href="/login" className="font-semibold text-brand-orange hover:underline">
          Login
        </Link>
      </p>
    </form>
  );
}
