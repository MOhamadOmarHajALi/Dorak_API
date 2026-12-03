-- CreateEnum
CREATE TYPE "RequestType" AS ENUM ('event', 'b2b');

-- CreateEnum
CREATE TYPE "EventStatus" AS ENUM ('new', 'contacted', 'confirmed', 'done', 'cancelled');

-- CreateTable
CREATE TABLE "EventRequest" (
    "id" UUID NOT NULL,
    "name" VARCHAR(160) NOT NULL,
    "organization" VARCHAR(180),
    "governorate" "Governorate" NOT NULL,
    "requestType" "RequestType" NOT NULL,
    "estimatedPeople" INTEGER NOT NULL,
    "requestedDate" DATE,
    "details" TEXT NOT NULL,
    "phone" VARCHAR(20) NOT NULL,
    "status" "EventStatus" NOT NULL DEFAULT 'new',
    "adminNotes" TEXT,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "EventRequest_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "EventRequest_status_createdAt_idx" ON "EventRequest"("status", "createdAt" DESC);

ALTER TABLE "EventRequest" ADD CONSTRAINT "event_people_chk" CHECK ("estimatedPeople" BETWEEN 1 AND 5000);