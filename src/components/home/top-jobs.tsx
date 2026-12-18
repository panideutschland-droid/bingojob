"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { DemoJob } from "@/lib/demo-data";
import { JobCard } from "@/components/job-card";
import { SectionHeading } from "@/components/section-heading";
import { useLocale } from "@/i18n/locale-provider";

export function TopJobs({ jobs }: { jobs: DemoJob[] }) {
  const { d } = useLocale();
  const featured = jobs.slice(0, 3);

  return (
    <section className="container py-8">
      <div className="flex items-center justify-between">
        <SectionHeading title={d.sections.topJobs} />
        <Link
          href="/jobs"
          className="mb-2 flex items-center gap-1 text-sm font-semibold text-brand-orange hover:underline"
        >
          {d.sections.allJobs}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((job) => (
          <JobCard key={job.slug} job={job} />
        ))}
      </div>
    </section>
  );
}
