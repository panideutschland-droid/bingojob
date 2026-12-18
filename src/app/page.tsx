import { Hero } from "@/components/home/hero";
import { PopularCategories } from "@/components/home/popular-categories";
import { TopJobs } from "@/components/home/top-jobs";
import { EmployerBanner } from "@/components/home/employer-banner";
import { SeekerBanner } from "@/components/home/seeker-banner";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="relative -mt-6 rounded-t-[1.75rem] bg-background">
        <PopularCategories />
        <TopJobs />
        <EmployerBanner />
        <SeekerBanner />
      </div>
    </>
  );
}
