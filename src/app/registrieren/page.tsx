import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/page-placeholder";

export const metadata: Metadata = { title: "Registrieren" };

export default function RegistrierenPage() {
  return (
    <PagePlaceholder title="Registrieren">
      <p className="text-sm text-muted-foreground">
        Die Registrierung folgt in Phase 4 (Authentifizierung).
      </p>
    </PagePlaceholder>
  );
}
