import type { ReactNode } from "react";

interface PagePlaceholderProps {
  title: string;
  children?: ReactNode;
}

export function PagePlaceholder({ title, children }: PagePlaceholderProps) {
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
            Diese Seite befindet sich derzeit im Aufbau.
          </p>
        )}
      </section>
    </>
  );
}
