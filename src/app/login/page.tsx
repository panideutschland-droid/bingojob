import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/page-placeholder";

export const metadata: Metadata = { title: "Login" };

export default function LoginPage() {
  return (
    <PagePlaceholder title="Login">
      <p className="text-sm text-muted-foreground">
        Der Login folgt in Phase 4 (Authentifizierung).
      </p>
    </PagePlaceholder>
  );
}
