import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SectionHeadingProps {
  title: string;
  linkHref?: string;
  linkLabel?: string;
}

export function SectionHeading({ title, linkHref, linkLabel }: SectionHeadingProps) {
  return (
    <div className="mb-4 flex items-center justify-between gap-4">
      <h2 className="flex items-center gap-2 text-lg font-extrabold text-navy sm:text-xl">
        <span aria-hidden className="h-6 w-1 rounded-full bg-brand-orange" />
        {title}
      </h2>
      {linkHref && linkLabel && (
        <Link
          href={linkHref}
          className="flex shrink-0 items-center gap-1 text-xs font-semibold text-navy/80 hover:text-brand-orange"
        >
          {linkLabel}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      )}
    </div>
  );
}
