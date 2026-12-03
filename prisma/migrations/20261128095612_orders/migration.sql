-- CreateEnum
CREATE TYPE "OrderType" AS ENUM ('rent', 'buy');

-- CreateEnum
CREATE TYPE "OrderSource" AS ENUM ('catalog_cart', 'post_rental_buy');

-- CreateEnum
CREATE TYPE "PaymentMethod" AS ENUM ('COD');

-- CreateEnum
CREATE TYPE "OrderStatus" AS ENUM ('Pending_Contact', 'Confirmed', 'Out_for_Delivery', 'Rental_Active', 'Returned_Completed', 'Purchased_Completed', 'Cancelled');

-- CreateTable
CREATE TABLE "Order" (
    "id" UUID NOT NULL,
    "seq" SERIAL NOT NULL,
    "userId" UUID NOT NULL,
    "orderType" "OrderType" NOT NULL,
    "orderSource" "OrderSource" NOT NULL DEFAULT 'catalog_cart',
    "relatedOrderId" UUID,
    "governorate" "Governorate" NOT NULL,
    "addressDetails" TEXT NOT NULL,
    "phone" VARCHAR(20) NOT NULL,
    "subtotal" DECIMAL(10,2) NOT NULL,
    "deliveryFee" DECIMAL(10,2) NOT NULL,
    "grandTotal" DECIMAL(10,2) NOT NULL,
    "paymentMethod" "PaymentMethod" NOT NULL DEFAULT 'COD',
    "status" "OrderStatus" NOT NULL DEFAULT 'Pending_Contact',
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "Order_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OrderItem" (
    "id" UUID NOT NULL,
    "orderId" UUID NOT NULL,
    "productId" UUID NOT NULL,
    "packageGameId" UUID,
    "snapshotTitle" VARCHAR(220) NOT NULL,
    "unitPriceSnapshot" DECIMAL(10,2) NOT NULL,

    CONSTRAINT "OrderItem_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Order_seq_key" ON "Order"("seq");

-- CreateIndex
CREATE INDEX "Order_userId_createdAt_idx" ON "Order"("userId", "createdAt" DESC);

-- CreateIndex
CREATE INDEX "Order_status_governorate_idx" ON "Order"("status", "governorate");

-- CreateIndex
CREATE INDEX "OrderItem_orderId_idx" ON "OrderItem"("orderId");

-- CreateIndex
CREATE INDEX "OrderItem_productId_idx" ON "OrderItem"("productId");

-- AddForeignKey
ALTER TABLE "Order" ADD CONSTRAINT "Order_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Order" ADD CONSTRAINT "Order_relatedOrderId_fkey" FOREIGN KEY ("relatedOrderId") REFERENCES "Order"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrderItem" ADD CONSTRAINT "OrderItem_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrderItem" ADD CONSTRAINT "OrderItem_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrderItem" ADD CONSTRAINT "OrderItem_packageGameId_fkey" FOREIGN KEY ("packageGameId") REFERENCES "PackageGame"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "Order" ADD CONSTRAINT "order_total_chk" CHECK ("subtotal" >= 0 AND "grandTotal" = "subtotal" + "deliveryFee");
ALTER TABLE "Order" ADD CONSTRAINT "order_related_chk"
  CHECK (("orderSource" = 'post_rental_buy') = ("relatedOrderId" IS NOT NULL));