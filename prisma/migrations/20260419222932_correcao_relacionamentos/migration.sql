/*
  Warnings:

  - You are about to drop the `_PartToServiceOrder` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the column `createAt` on the `Movement` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "_PartToServiceOrder_B_index";

-- DropIndex
DROP INDEX "_PartToServiceOrder_AB_unique";

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "_PartToServiceOrder";
PRAGMA foreign_keys=on;

-- CreateTable
CREATE TABLE "OrderPart" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "serviceOrderId" TEXT NOT NULL,
    "partId" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "unitPrice" REAL NOT NULL,
    CONSTRAINT "OrderPart_serviceOrderId_fkey" FOREIGN KEY ("serviceOrderId") REFERENCES "ServiceOrder" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "OrderPart_partId_fkey" FOREIGN KEY ("partId") REFERENCES "Part" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Movement" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "partId" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "reason" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Movement_partId_fkey" FOREIGN KEY ("partId") REFERENCES "Part" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Movement" ("id", "partId", "quantity", "reason", "type") SELECT "id", "partId", "quantity", "reason", "type" FROM "Movement";
DROP TABLE "Movement";
ALTER TABLE "new_Movement" RENAME TO "Movement";
CREATE TABLE "new_Part" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "price" REAL NOT NULL,
    "minQuantity" INTEGER NOT NULL,
    "currentQuantity" INTEGER NOT NULL,
    "location" TEXT NOT NULL,
    "supplierId" TEXT,
    CONSTRAINT "Part_supplierId_fkey" FOREIGN KEY ("supplierId") REFERENCES "Supplier" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Part" ("category", "code", "currentQuantity", "id", "location", "minQuantity", "name", "price") SELECT "category", "code", "currentQuantity", "id", "location", "minQuantity", "name", "price" FROM "Part";
DROP TABLE "Part";
ALTER TABLE "new_Part" RENAME TO "Part";
CREATE UNIQUE INDEX "Part_code_key" ON "Part"("code");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
