import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/page-placeholder";
import { getDictionary } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const d = await getDictionary();
  return { title: d.pages.impressum };
}

export default async function ImpressumPage() {
  const d = await getDictionary();
  return (
    <PagePlaceholder title={d.pages.impressum}>
      <p className="max-w-prose text-sm text-muted-foreground">
        {d.pages.legalPlaceholder}
      </p>
    </PagePlaceholder>
  );
}
