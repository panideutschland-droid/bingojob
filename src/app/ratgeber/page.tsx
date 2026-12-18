import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/page-placeholder";
import { getDictionary } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const d = await getDictionary();
  return { title: d.pages.ratgeber };
}

export default async function RatgeberPage() {
  const d = await getDictionary();
  return <PagePlaceholder title={d.pages.ratgeber} />;
}
