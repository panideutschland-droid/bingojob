import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/page-placeholder";

export const metadata: Metadata = { title: "Datenschutz" };

export default function DatenschutzPage() {
  return (
    <PagePlaceholder title="Datenschutzerklärung">
      <p className="max-w-prose text-sm text-muted-foreground">
        Platzhalter – die Datenschutzerklärung wird ergänzt.
      </p>
    </PagePlaceholder>
  );
}
