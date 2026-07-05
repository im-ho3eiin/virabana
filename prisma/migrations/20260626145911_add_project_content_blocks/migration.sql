-- AlterTable
ALTER TABLE "Project" ADD COLUMN     "content" JSONB,
ADD COLUMN     "excerpt" TEXT;

-- AlterTable
ALTER TABLE "ProjectImage" ADD COLUMN     "alt" TEXT,
ADD COLUMN     "kind" TEXT NOT NULL DEFAULT 'gallery';
