import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/page-placeholder";

export const metadata: Metadata = { title: "AGB" };

export default function AgbPage() {
  return (
    <PagePlaceholder title="Allgemeine Geschäftsbedingungen">
      <p className="max-w-prose text-sm text-muted-foreground">
        Platzhalter – die AGB werden ergänzt.
      </p>
    </PagePlaceholder>
  );
}
