"use client";

import type { ReactNode } from "react";
import { useLocale } from "@/i18n/locale-provider";

interface PagePlaceholderProps {
  title: string;
  children?: ReactNode;
}

export function PagePlaceholder({ title, children }: PagePlaceholderProps) {
  const { d } = useLocale();
  return (
    <>
      <section className="bg-navy py-10">
        <div className="container">
          <h1 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
            {title}
          </h1>
        </div>
      </section>
      <section className="container py-8">
        {children ?? (
          <p className="text-sm text-muted-foreground">
            {d.pages.underConstruction}
          </p>
        )}
      </section>
    </>
  );
}
