-- CreateEnum
CREATE TYPE "ProductType" AS ENUM ('package', 'strategy_game');

-- CreateTable
CREATE TABLE "Product" (
    "id" UUID NOT NULL,
    "categoryId" UUID NOT NULL,
    "productType" "ProductType" NOT NULL,
    "name" VARCHAR(180) NOT NULL,
    "slug" VARCHAR(200) NOT NULL,
    "description" TEXT NOT NULL,
    "ageMin" SMALLINT NOT NULL,
    "playersMin" SMALLINT NOT NULL,
    "playersMax" SMALLINT NOT NULL,
    "playTime" SMALLINT NOT NULL,
    "rentalPrice" DECIMAL(10,2) NOT NULL,
    "purchasePrice" DECIMAL(10,2) NOT NULL,
    "rulesVideoUrl" TEXT,
    "guideText" TEXT,
    "componentsChecklist" JSONB,
    "images" JSONB NOT NULL DEFAULT '[]',
    "totalQuantity" INTEGER NOT NULL,
    "availableQuantity" INTEGER NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "Product_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PackageGame" (
    "id" UUID NOT NULL,
    "productId" UUID NOT NULL,
    "slotOrder" SMALLINT NOT NULL,
    "name" VARCHAR(180) NOT NULL,
    "description" TEXT NOT NULL,
    "imageUrl" TEXT,
    "rulesVideoUrl" TEXT,
    "guideText" TEXT,
    "componentsChecklist" JSONB NOT NULL DEFAULT '[]',
    "singlePurchasePrice" DECIMAL(10,2) NOT NULL,

    CONSTRAINT "PackageGame_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Product_slug_key" ON "Product"("slug");

-- CreateIndex
CREATE INDEX "Product_categoryId_productType_idx" ON "Product"("categoryId", "productType");

-- CreateIndex
CREATE UNIQUE INDEX "PackageGame_productId_slotOrder_key" ON "PackageGame"("productId", "slotOrder");

-- AddForeignKey
ALTER TABLE "Product" ADD CONSTRAINT "Product_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Category"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PackageGame" ADD CONSTRAINT "PackageGame_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "Product" ADD CONSTRAINT "product_qty_chk"
  CHECK ("totalQuantity" >= 0 AND "availableQuantity" BETWEEN 0 AND "totalQuantity");
ALTER TABLE "Product" ADD CONSTRAINT "product_players_chk"
  CHECK ("playersMin" >= 1 AND "playersMin" <= "playersMax");
ALTER TABLE "Product" ADD CONSTRAINT "product_prices_chk"
  CHECK ("rentalPrice" > 0 AND "purchasePrice" > 0);
ALTER TABLE "PackageGame" ADD CONSTRAINT "pkggame_slot_chk" CHECK ("slotOrder" BETWEEN 1 AND 3);
ALTER TABLE "PackageGame" ADD CONSTRAINT "pkggame_price_chk" CHECK ("singlePurchasePrice" > 0);

CREATE INDEX "product_available_idx" ON "Product" ("availableQuantity")
  WHERE "isActive" AND "availableQuantity" > 0;