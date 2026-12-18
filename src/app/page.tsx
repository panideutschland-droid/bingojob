import { Hero } from "@/components/home/hero";
import { PopularCategories } from "@/components/home/popular-categories";
import { TopJobs } from "@/components/home/top-jobs";
import { EmployerBanner } from "@/components/home/employer-banner";
import { SeekerBanner } from "@/components/home/seeker-banner";
import { getCategories, getJobs } from "@/lib/data";
import { getLocale } from "@/i18n/server";

export default async function Home() {
  const locale = await getLocale();
  const [categories, jobs] = await Promise.all([
    getCategories(),
    getJobs(locale),
  ]);

  return (
    <>
      <Hero />
      <div className="relative -mt-6 rounded-t-[1.75rem] bg-background">
        <PopularCategories categories={categories} />
        <TopJobs jobs={jobs} />
        <EmployerBanner />
        <SeekerBanner />
      </div>
    </>
  );
}
