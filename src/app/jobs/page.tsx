import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/page-placeholder";

export const metadata: Metadata = { title: "Jobs" };

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const entries = Object.entries(params).filter(([, v]) => v);

  return (
    <PagePlaceholder title="Jobs">
      {entries.length > 0 ? (
        <div className="rounded-xl border border-border bg-card p-4 text-sm">
          <p className="font-semibold text-foreground">Suchparameter:</p>
          <ul className="mt-2 space-y-1 text-muted-foreground">
            {entries.map(([k, v]) => (
              <li key={k}>
                <span className="font-medium text-foreground">{k}:</span>{" "}
                {String(v)}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted-foreground/70">
            Die vollständige Jobsuche folgt in Phase 3.
          </p>
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">
          Die vollständige Jobsuche folgt in Phase 3.
        </p>
      )}
    </PagePlaceholder>
  );
}
