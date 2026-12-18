import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Clock3, ShieldX } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { getDictionary } from "@/i18n/server";
import { cn } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const d = await getDictionary();
  return { title: d.confirm.title };
}

export default async function BestaetigenPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const d = await getDictionary();
  const sp = await searchParams;
  const ok = sp.status === "ok";

  return (
    <section className="container max-w-xl py-16">
      <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
        {ok ? (
          <>
            <CheckCircle2 className="mx-auto h-12 w-12 text-brand-green" />
            <h1 className="mt-4 font-display text-xl font-extrabold text-navy">
              {d.confirm.successTitle}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-foreground/75">
              {d.confirm.successText}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-muted px-4 py-1.5 text-xs font-semibold text-foreground/70">
              <Clock3 className="h-3.5 w-3.5 text-brand-orange" />
              {d.confirm.pendingTitle}
            </p>
            <div className="mt-6">
              <Link href="/" className={cn(buttonVariants({ variant: "outline" }))}>
                {d.confirm.backHome}
              </Link>
            </div>
          </>
        ) : (
          <>
            <ShieldX className="mx-auto h-12 w-12 text-destructive" />
            <h1 className="mt-4 font-display text-xl font-extrabold text-navy">
              {d.confirm.invalidTitle}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-foreground/75">
              {d.confirm.invalidText}
            </p>
            <div className="mt-6">
              <Link href="/registrieren" className={cn(buttonVariants())}>
                {d.nav.register}
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
