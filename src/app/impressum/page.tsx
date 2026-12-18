import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/page-placeholder";

export const metadata: Metadata = { title: "Impressum" };

export default function ImpressumPage() {
  return (
    <PagePlaceholder title="Impressum">
      <p className="max-w-prose text-sm text-muted-foreground">
        Platzhalter – die Angaben gemäß § 5 DDG werden ergänzt, sobald die
        Betreiberdaten vorliegen.
      </p>
    </PagePlaceholder>
  );
}
