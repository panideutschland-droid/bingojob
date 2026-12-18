"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useLocale } from "@/i18n/locale-provider";

const inputCls =
  "w-full rounded-xl border border-input bg-white px-3.5 py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "error"; message: string };

export function LoginForm() {
  const { d } = useLocale();
  const router = useRouter();
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ kind: "sending" });
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(
        Object.fromEntries(new FormData(e.currentTarget))
      ),
    });
    const json = await res.json();
    if (res.ok) {
      router.push(json.redirect ?? "/konto");
      router.refresh();
    } else {
      setStatus({ kind: "error", message: json.error });
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-sm"
    >
      <h1 className="font-display text-xl font-extrabold text-navy">
        {d.login.title}
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">{d.login.subtitle}</p>

      <div className="mt-5 space-y-3">
        <input
          type="email"
          name="email"
          placeholder={d.login.email}
          required
          autoComplete="email"
          className={inputCls}
        />
        <input
          type="password"
          name="password"
          placeholder={d.login.password}
          required
          autoComplete="current-password"
          className={inputCls}
        />
      </div>

      {status.kind === "error" && (
        <p role="alert" className="mt-3 text-sm font-medium text-destructive">
          {status.message}
        </p>
      )}

      <button
        type="submit"
        disabled={status.kind === "sending"}
        className="mt-5 w-full rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow transition-colors hover:bg-primary/90 disabled:opacity-60"
      >
        {status.kind === "sending" ? d.login.sending : d.login.submit}
      </button>

      <p className="mt-4 text-center text-xs text-muted-foreground">
        {d.login.noAccount}{" "}
        <Link
          href="/registrieren"
          className="font-semibold text-brand-orange hover:underline"
        >
          {d.login.registerLink}
        </Link>
      </p>
    </form>
  );
}
