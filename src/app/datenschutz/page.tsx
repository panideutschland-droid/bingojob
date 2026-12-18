import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/page-placeholder";
import { getDictionary } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const d = await getDictionary();
  return { title: d.pages.datenschutz };
}

export default async function DatenschutzPage() {
  const d = await getDictionary();
  return (
    <PagePlaceholder title={d.pages.datenschutz}>
      <p className="max-w-prose text-sm text-muted-foreground">
        {d.pages.legalPlaceholder}
      </p>
    </PagePlaceholder>
  );
}
