/*
  Which actives actually help each concern.

  Slugs match the `Ingredient.name` values seeded from data/products.js.
  A few entries list actives the catalogue does not stock yet (azelaic-acid,
  kojic-acid, ...). That is harmless: matching is an intersection, so an
  ingredient nobody carries simply never scores.
*/

const concernIngredients = {
  acne: ["salicylic-acid", "niacinamide", "azelaic-acid", "zinc-pca", "green-tea", "hydrocolloid"],
  pimples: ["salicylic-acid", "niacinamide", "hydrocolloid", "azelaic-acid"],
  blackheads: ["salicylic-acid", "niacinamide"],
  whiteheads: ["salicylic-acid", "niacinamide"],
  "acne-scars": ["snail-mucin", "vitamin-c", "glycolic-acid", "mandelic-acid", "niacinamide"],

  hyperpigmentation: ["alpha-arbutin", "tranexamic-acid", "kojic-acid", "vitamin-c", "niacinamide", "azelaic-acid"],
  "dark-spots": ["vitamin-c", "alpha-arbutin", "tranexamic-acid", "kojic-acid", "niacinamide"],
  "uneven-skin-tone": ["vitamin-c", "niacinamide", "glycolic-acid", "alpha-arbutin"],
  tanning: ["vitamin-c", "alpha-arbutin", "niacinamide"],
  "sun-damage": ["vitamin-c", "niacinamide", "uv-filters"],

  "open-pores": ["niacinamide", "salicylic-acid", "zinc-pca"],
  "oily-skin": ["niacinamide", "salicylic-acid", "zinc-pca", "green-tea"],

  "dry-skin": ["hyaluronic-acid", "ceramides", "squalane", "panthenol"],
  dehydration: ["hyaluronic-acid", "glycerin", "panthenol", "squalane"],
  "combination-skin": ["niacinamide", "hyaluronic-acid"],
  "normal-skin": ["niacinamide", "hyaluronic-acid"],

  "sensitive-skin": ["ceramides", "panthenol", "cica", "aloe-vera"],
  redness: ["cica", "green-tea", "aloe-vera", "panthenol"],
  "skin-barrier-damage": ["ceramides", "panthenol", "snail-mucin", "hyaluronic-acid", "squalane", "cica"],

  "dull-skin": ["vitamin-c", "rice-extract", "glycolic-acid", "lactic-acid"],
  "fine-lines": ["retinol", "peptides", "hyaluronic-acid"],
  wrinkles: ["retinol", "peptides", "hyaluronic-acid"],

  "dark-circles": ["caffeine", "niacinamide", "vitamin-c"],
  "puffy-eyes": ["caffeine"],
};

export default concernIngredients;
