import products from "../data/products";
import ingredientMappings from "../data/ingredientMappings";

const WEIGHTS = {
  ingredient: 60,
  skinType: 20,
  rating: 15,
  popularity: 5,
};

function unique(array) {
  return [...new Set(array)];
}

function getRequiredIngredients(concerns) {
  let ingredients = [];

  concerns.forEach((concern) => {
    if (ingredientMappings[concern]) {
      ingredients.push(...ingredientMappings[concern]);
    }
  });

  return unique(ingredients);
}

function ingredientScore(product, requiredIngredients) {
  if (!requiredIngredients.length) return 0;

  let matches = 0;

  requiredIngredients.forEach((ingredient) => {
    if (product.ingredients.includes(ingredient)) {
      matches++;
    }
  });

  return (matches / requiredIngredients.length) * WEIGHTS.ingredient;
}

function skinTypeScore(product, skinType) {
  if (product.skinTypes.includes("all-skin-types")) {
    return WEIGHTS.skinType;
  }

  if (product.skinTypes.includes(skinType)) {
    return WEIGHTS.skinType;
  }

  return 0;
}

function ratingScore(product) {
  return (product.rating / 5) * WEIGHTS.rating;
}

function popularityScore(product) {
  const MAX = 150000;

  return Math.min(
    (product.ratingCount / MAX) * WEIGHTS.popularity,
    WEIGHTS.popularity
  );
}

function sensitivityPenalty(product, sensitiveSkin) {
  if (!sensitiveSkin) return 0;

  return product.sensitivitySafe ? 0 : 20;
}

function concernScore(product, concerns) {
  let score = 0;

  concerns.forEach((concern) => {
    if (product.concerns.includes(concern)) {
      score += 5;
    }
  });

  return score;
}

export function recommendProducts({
  skinType,
  concerns,
  sensitiveSkin,
}) {
  const requiredIngredients = getRequiredIngredients(concerns);

  const recommendations = products
    .map((product) => {
      const score =
        ingredientScore(product, requiredIngredients) +
        skinTypeScore(product, skinType) +
        ratingScore(product) +
        popularityScore(product) +
        concernScore(product, concerns) -
        sensitivityPenalty(product, sensitiveSkin);

      return {
        ...product,
        score: Number(score.toFixed(2)),
      };
    })
    .sort((a, b) => b.score - a.score);

  return recommendations;
}