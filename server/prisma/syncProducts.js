/*
  Non-destructive product sync.

  seed.js wipes every table (favorites included) and renumbers products.
  This script instead updates the existing rows in place, matching on the
  `id` in data/products.js, so favorites and product IDs survive.

  Run with:  npm run sync:products
*/

import { PrismaClient } from "@prisma/client";
import products from "../data/products.js";

const prisma = new PrismaClient();

/* Upserts a lookup row and returns its id. */
const lookupId = async (model, name) => {
  const row = await prisma[model].upsert({
    where: { name },
    update: {},
    create: { name },
  });

  return row.id;
};

/* Replaces a product's join rows with exactly the given names. */
const syncJoin = async ({ joinModel, lookupModel, foreignKey, productId, names }) => {
  const ids = [];

  for (const name of names) {
    ids.push(await lookupId(lookupModel, name));
  }

  await prisma[joinModel].deleteMany({
    where: { productId },
  });

  for (const id of ids) {
    await prisma[joinModel].create({
      data: { productId, [foreignKey]: id },
    });
  }
};

async function main() {
  let updated = 0;
  let missing = 0;

  for (const p of products) {
    const existing = await prisma.product.findUnique({
      where: { id: p.id },
    });

    if (!existing) {
      console.log(`… id ${p.id} not in database, creating`);
      missing++;
    }

    const data = {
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
    };

    await prisma.product.upsert({
      where: { id: p.id },
      update: data,
      create: { id: p.id, ...data },
    });

    await syncJoin({
      joinModel: "productIngredient",
      lookupModel: "ingredient",
      foreignKey: "ingredientId",
      productId: p.id,
      names: p.ingredients,
    });

    await syncJoin({
      joinModel: "productConcern",
      lookupModel: "concern",
      foreignKey: "concernId",
      productId: p.id,
      names: p.concerns,
    });

    await syncJoin({
      joinModel: "productSkinType",
      lookupModel: "skinType",
      foreignKey: "skinTypeId",
      productId: p.id,
      names: p.skinTypes,
    });

    updated++;
    console.log(`✔ ${p.id.toString().padStart(2)}  ${p.brand} — ${p.name}`);
  }

  const favorites = await prisma.favorite.count();

  console.log(`\n✅ Synced ${updated} products (${missing} created)`);
  console.log(`   Favorites preserved: ${favorites}`);
}

main()
  .catch((error) => {
    console.error("Sync failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
