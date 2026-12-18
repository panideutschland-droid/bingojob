import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/page-placeholder";
import { getDictionary } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const d = await getDictionary();
  return { title: d.pages.login };
}

export default async function LoginPage() {
  const d = await getDictionary();
  return (
    <PagePlaceholder title={d.pages.login}>
      <p className="text-sm text-muted-foreground">{d.pages.comingPhase4}</p>
    </PagePlaceholder>
  );
}
