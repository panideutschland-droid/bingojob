import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { BadgeCheck, Building2, LogOut, MapPin, UserRound } from "lucide-react";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/session";
import { getDictionary, getLocale } from "@/i18n/server";
import { typeLabel } from "@/lib/mappers";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const d = await getDictionary();
  return { title: d.konto.title };
}

const STATUS_STYLE: Record<string, string> = {
  APPROVED: "bg-emerald-100 text-emerald-800",
  PENDING_APPROVAL: "bg-amber-100 text-amber-800",
  PENDING_VERIFICATION: "bg-amber-100 text-amber-800",
  REJECTED: "bg-red-100 text-red-700",
  SUSPENDED: "bg-red-100 text-red-700",
};

export default async function KontoPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const d = await getDictionary();
  const locale = await getLocale();

  const seeker =
    user.role === "JOB_SEEKER"
      ? await prisma.jobSeekerProfile.findUnique({
          where: { userId: user.id },
        })
      : null;
  const employer =
    user.role === "EMPLOYER"
      ? await prisma.employerProfile.findUnique({
          where: { userId: user.id },
          include: { company: true },
        })
      : null;

  const statusKey = {
    APPROVED: d.konto.statusApproved,
    PENDING_APPROVAL: d.konto.statusPendingApproval,
    PENDING_VERIFICATION: d.konto.statusPendingVerification,
    REJECTED: d.konto.statusRejected,
    SUSPENDED: d.konto.statusSuspended,
  }[user.status];

  const planTier = seeker?.planTier ?? employer?.planTier;
  const cycleMonths = seeker?.billingCycleMonths ?? employer?.billingCycleMonths;
  const planLabel =
    planTier === "PRO"
      ? d.konto.planPro
      : user.role === "EMPLOYER"
        ? d.konto.planBasis
        : d.konto.planFree;

  return (
    <div className="container max-w-2xl py-10">
      <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="font-display text-xl font-extrabold text-navy">
              {d.konto.welcome}, {user.name ?? user.email}
            </h1>
            <p className="mt-0.5 text-sm text-muted-foreground">{user.email}</p>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs font-semibold text-foreground/75">
            {user.role === "JOB_SEEKER" ? (
              <UserRound className="h-3.5 w-3.5" />
            ) : (
              <Building2 className="h-3.5 w-3.5" />
            )}
            {user.role === "JOB_SEEKER"
              ? d.konto.roleSeeker
              : d.konto.roleEmployer}
          </span>
        </div>

        <dl className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-muted/50 p-3.5">
            <dt className="text-xs font-semibold text-muted-foreground">
              {d.konto.status}
            </dt>
            <dd className="mt-1.5">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${STATUS_STYLE[user.status]}`}
              >
                {user.status === "APPROVED" && (
                  <BadgeCheck className="h-3.5 w-3.5" />
                )}
                {statusKey}
              </span>
            </dd>
          </div>
          <div className="rounded-xl bg-muted/50 p-3.5">
            <dt className="text-xs font-semibold text-muted-foreground">
              {d.konto.plan}
            </dt>
            <dd className="mt-1.5 text-sm font-bold text-navy">
              {planLabel}
              {cycleMonths ? (
                <span className="ml-1.5 text-xs font-normal text-muted-foreground">
                  · {d.konto.cycleLabel(cycleMonths)}
                </span>
              ) : null}
            </dd>
          </div>
          <div className="rounded-xl bg-muted/50 p-3.5">
            <dt className="text-xs font-semibold text-muted-foreground">
              {d.konto.memberSince}
            </dt>
            <dd className="mt-1.5 text-sm font-medium text-foreground">
              {user.createdAt.toLocaleDateString(
                locale === "en" ? "en-GB" : "de-DE"
              )}
            </dd>
          </div>
        </dl>

        {(seeker || employer) && (
          <div className="mt-6 border-t border-border pt-5">
            <h2 className="text-sm font-bold text-navy">
              {d.konto.profileSection}
            </h2>
            <div className="mt-3 space-y-2 text-sm text-foreground/80">
              {seeker?.headline && (
                <p>
                  <span className="font-semibold">
                    {d.konto.profileHeadline}:
                  </span>{" "}
                  {seeker.headline}
                </p>
              )}
              {(seeker?.city || employer?.company?.city) && (
                <p className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  {seeker?.city ?? employer?.company?.city}
                </p>
              )}
              {employer?.company?.name && (
                <p>
                  <span className="font-semibold">
                    {d.konto.profileCompany}:
                  </span>{" "}
                  {employer.company.name}
                </p>
              )}
              {seeker && seeker.skills.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {seeker.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-muted px-2.5 py-1 text-[0.68rem] font-medium text-foreground/80"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              )}
              {seeker && seeker.desiredJobTypes.length > 0 && (
                <p className="text-xs text-muted-foreground">
                  {seeker.desiredJobTypes.map(typeLabel).join(" · ")}
                </p>
              )}
            </div>
          </div>
        )}

        <form method="post" action="/api/logout" className="mt-6">
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 px-6 py-3 text-sm font-bold text-red-600 transition-colors hover:bg-red-50"
          >
            <LogOut className="h-4 w-4" />
            {d.konto.logout}
          </button>
        </form>
      </div>
    </div>
  );
}
