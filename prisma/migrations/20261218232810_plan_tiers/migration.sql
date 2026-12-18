-- CreateEnum
CREATE TYPE "PlanTier" AS ENUM ('FREE', 'BASIS', 'PRO');

-- AlterTable
ALTER TABLE "employer_profiles" ADD COLUMN     "billingCycleMonths" INTEGER NOT NULL DEFAULT 1,
ADD COLUMN     "planTier" "PlanTier" NOT NULL DEFAULT 'BASIS';

-- AlterTable
ALTER TABLE "job_seeker_profiles" ADD COLUMN     "billingCycleMonths" INTEGER NOT NULL DEFAULT 1,
ADD COLUMN     "planTier" "PlanTier" NOT NULL DEFAULT 'FREE';
