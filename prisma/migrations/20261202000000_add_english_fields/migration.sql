-- AlterTable
ALTER TABLE "Club" ADD COLUMN     "activityDaysEn" TEXT,
ADD COLUMN     "activityHoursEn" TEXT,
ADD COLUMN     "activityLocationEn" TEXT,
ADD COLUMN     "contactPersonEn" TEXT,
ADD COLUMN     "descriptionEn" TEXT,
ADD COLUMN     "feeEn" TEXT,
ADD COLUMN     "locationEn" TEXT,
ADD COLUMN     "nameEn" TEXT,
ADD COLUMN     "shortDescriptionEn" TEXT;

-- AlterTable
ALTER TABLE "Schedule" ADD COLUMN     "detailsEn" TEXT,
ADD COLUMN     "locationEn" TEXT;

-- AlterTable
ALTER TABLE "Announcement" ADD COLUMN     "contentEn" TEXT,
ADD COLUMN     "summaryEn" TEXT,
ADD COLUMN     "titleEn" TEXT;

