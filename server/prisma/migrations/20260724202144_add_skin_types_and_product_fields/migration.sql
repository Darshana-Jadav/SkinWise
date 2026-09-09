/*
  Warnings:

  - Added the required column `category` to the `Product` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `product` ADD COLUMN `category` VARCHAR(191) NOT NULL,
    ADD COLUMN `howToUse` VARCHAR(191) NULL,
    ADD COLUMN `officialWebsite` VARCHAR(191) NULL,
    ADD COLUMN `rating` DOUBLE NULL,
    ADD COLUMN `ratingCount` INTEGER NULL,
    ADD COLUMN `sensitivitySafe` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `whyRecommended` JSON NULL;

-- CreateTable
CREATE TABLE `SkinType` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `SkinType_name_key`(`name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ProductSkinType` (
    `productId` INTEGER NOT NULL,
    `skinTypeId` INTEGER NOT NULL,

    PRIMARY KEY (`productId`, `skinTypeId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `ProductSkinType` ADD CONSTRAINT `ProductSkinType_productId_fkey` FOREIGN KEY (`productId`) REFERENCES `Product`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ProductSkinType` ADD CONSTRAINT `ProductSkinType_skinTypeId_fkey` FOREIGN KEY (`skinTypeId`) REFERENCES `SkinType`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
