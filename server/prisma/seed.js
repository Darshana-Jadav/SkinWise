import { PrismaClient } from "@prisma/client";
import products from "../data/products.js";

const prisma = new PrismaClient();

async function main() {
  console.log("Clearing database...");

  await prisma.favorite.deleteMany();
  await prisma.productConcern.deleteMany();
  await prisma.productIngredient.deleteMany();
  await prisma.productSkinType.deleteMany();

  await prisma.product.deleteMany();
  await prisma.concern.deleteMany();
  await prisma.ingredient.deleteMany();
  await prisma.skinType.deleteMany();

  console.log("Database cleared.");

  for (const p of products) {
    const product = await prisma.product.create({
      data: {
        name: p.name,
        brand: p.brand,
        category: p.category,
        description: p.description,
        image: p.image,
        price: p.price ?? null,
        rating: p.rating,
        ratingCount: p.ratingCount,
        sensitivitySafe: p.sensitivitySafe,
        officialWebsite: p.officialWebsite,
        howToUse: p.howToUse,
        whyRecommended: p.whyRecommended,
        productUrl: p.officialWebsite,
      },
    });

    // Ingredients
    for (const ing of p.ingredients) {
      const ingredient = await prisma.ingredient.upsert({
        where: { name: ing },
        update: {},
        create: { name: ing },
      });

      await prisma.productIngredient.create({
        data: {
          productId: product.id,
          ingredientId: ingredient.id,
        },
      });
    }

    // Concerns
    for (const con of p.concerns) {
      const concern = await prisma.concern.upsert({
        where: { name: con },
        update: {},
        create: { name: con },
      });

      await prisma.productConcern.create({
        data: {
          productId: product.id,
          concernId: concern.id,
        },
      });
    }

    // Skin Types
    for (const skin of p.skinTypes) {
      const skinType = await prisma.skinType.upsert({
        where: { name: skin },
        update: {},
        create: { name: skin },
      });

      await prisma.productSkinType.create({
        data: {
          productId: product.id,
          skinTypeId: skinType.id,
        },
      });
    }

    console.log(`✔ ${product.name}`);
  }

  console.log("✅ Database Seeded Successfully");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });