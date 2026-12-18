import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

// /admin?key=ADMIN_TOKEN – temporary approval queue for accounts
// that confirmed their email (PENDING_APPROVAL). Real admin auth
// replaces the shared-secret gate in Phase 4.
export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ key?: string }>;
}) {
  const { key = "" } = await searchParams;
  const expected = process.env.ADMIN_TOKEN ?? "";

  if (!expected || key !== expected) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16">
        <h1 className="text-xl font-bold">Admin – Freigaben</h1>
        <p className="mt-4 text-sm text-zinc-600">
          Zugriff verweigert. ADMIN_TOKEN ist nicht gesetzt oder der
          Schlüssel stimmt nicht.
        </p>
      </main>
    );
  }

  const pending = await prisma.user.findMany({
    where: { status: "PENDING_APPROVAL" },
    orderBy: { createdAt: "asc" },
    include: {
      seekerProfile: true,
      employerProfile: { include: { company: true } },
      consentRecords: { select: { type: true } },
    },
  });

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-bold">Ausstehende Freigaben</h1>
      <p className="mt-2 text-sm text-zinc-600">
        {pending.length} Konto(en) warten auf Ihre Entscheidung.
      </p>

      <ul className="mt-6 space-y-4">
        {pending.map((u) => (
          <li
            key={u.id}
            className="rounded-2xl border border-zinc-200 bg-white p-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="font-semibold">
                  {u.seekerProfile
                    ? `${u.seekerProfile.firstName} ${u.seekerProfile.lastName}`
                    : u.employerProfile?.company?.name ?? u.name ?? u.email}
                </p>
                <p className="text-sm text-zinc-500">{u.email}</p>
              </div>
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">
                {u.role === "JOB_SEEKER" ? "Jobsuchende/r" : "Arbeitgeber"}
              </span>
            </div>

            {u.seekerProfile && (
              <p className="mt-2 text-sm text-zinc-600">
                {u.seekerProfile.headline} · {u.seekerProfile.city} ·{" "}
                {u.seekerProfile.skills.join(", ")}
              </p>
            )}

            <p className="mt-2 text-xs text-zinc-400">
              Registriert: {u.createdAt.toLocaleString("de-DE")} · Consents:{" "}
              {u.consentRecords.map((c) => c.type).join(", ")}
            </p>

            <div className="mt-4 flex gap-3">
              <form
                method="post"
                action={`/api/admin/decision?key=${encodeURIComponent(key)}`}
              >
                <input type="hidden" name="userId" value={u.id} />
                <input type="hidden" name="action" value="approve" />
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white"
                >
                  Freigeben
                </button>
              </form>
              <form
                method="post"
                action={`/api/admin/decision?key=${encodeURIComponent(key)}`}
              >
                <input type="hidden" name="userId" value={u.id} />
                <input type="hidden" name="action" value="reject" />
                <button
                  type="submit"
                  className="rounded-xl border border-red-300 px-4 py-2 text-sm font-semibold text-red-600"
                >
                  Ablehnen
                </button>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
