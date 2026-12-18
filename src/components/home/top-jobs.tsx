import { SectionHeading } from "@/components/section-heading";
import { JobCard } from "@/components/job-card";
import { DEMO_JOBS } from "@/lib/demo-data";

export function TopJobs() {
  const jobs = DEMO_JOBS.slice(0, 3);

  return (
    <section className="container pt-8">
      <SectionHeading
        title="Aktuelle Top-Jobs"
        linkHref="/jobs"
        linkLabel="Alle Jobs"
      />
      <ul className="flex flex-col gap-3">
        {jobs.map((job) => (
          <JobCard key={job.slug} job={job} />
        ))}
      </ul>
    </section>
  );
}
