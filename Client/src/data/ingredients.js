const ingredients = [
  {
    id: "niacinamide",
    name: "Niacinamide",
    type: "Vitamin",
    bestFor: [
      "acne",
      "dark-spots",
      "hyperpigmentation",
      "uneven-skin-tone",
      "open-pores",
      "oily-skin",
    ],
    avoidFor: [],
    beginnerFriendly: true,
  },

  {
    id: "salicylic-acid",
    name: "Salicylic Acid (BHA)",
    type: "Exfoliant",
    bestFor: [
      "acne",
      "blackheads",
      "whiteheads",
      "open-pores",
      "oily-skin",
    ],
    avoidFor: ["very-sensitive-skin"],
    beginnerFriendly: false,
  },

  {
    id: "hyaluronic-acid",
    name: "Hyaluronic Acid",
    type: "Hydration",
    bestFor: [
      "dry-skin",
      "skin-barrier-damage",
      "fine-lines",
    ],
    avoidFor: [],
    beginnerFriendly: true,
  },

  {
    id: "ceramides",
    name: "Ceramides",
    type: "Barrier Repair",
    bestFor: [
      "dry-skin",
      "skin-barrier-damage",
      "sensitive-skin",
    ],
    avoidFor: [],
    beginnerFriendly: true,
  },

  {
    id: "vitamin-c",
    name: "Vitamin C",
    type: "Antioxidant",
    bestFor: [
      "dark-spots",
      "hyperpigmentation",
      "dull-skin",
      "uneven-skin-tone",
      "sun-damage",
    ],
    avoidFor: ["very-sensitive-skin"],
    beginnerFriendly: true,
  },

  {
    id: "alpha-arbutin",
    name: "Alpha Arbutin",
    type: "Brightening",
    bestFor: [
      "hyperpigmentation",
      "dark-spots",
      "melasma",
      "pih",
    ],
    avoidFor: [],
    beginnerFriendly: true,
  },

  {
    id: "retinol",
    name: "Retinol",
    type: "Retinoid",
    bestFor: [
      "wrinkles",
      "fine-lines",
      "acne",
    ],
    avoidFor: [
      "pregnancy",
      "very-sensitive-skin",
    ],
    beginnerFriendly: false,
  },

  {
    id: "peptides",
    name: "Peptides",
    type: "Anti-aging",
    bestFor: [
      "fine-lines",
      "wrinkles",
      "skin-barrier-damage",
    ],
    avoidFor: [],
    beginnerFriendly: true,
  },

  {
    id: "azelaic-acid",
    name: "Azelaic Acid",
    type: "Treatment",
    bestFor: [
      "acne",
      "rosacea",
      "hyperpigmentation",
      "pih",
    ],
    avoidFor: [],
    beginnerFriendly: true,
  },

  {
    id: "tranexamic-acid",
    name: "Tranexamic Acid",
    type: "Brightening",
    bestFor: [
      "melasma",
      "hyperpigmentation",
      "dark-spots",
    ],
    avoidFor: [],
    beginnerFriendly: true,
  },

  {
    id: "kojic-acid",
    name: "Kojic Acid",
    type: "Brightening",
    bestFor: [
      "melasma",
      "dark-spots",
      "hyperpigmentation",
    ],
    avoidFor: [],
    beginnerFriendly: false,
  },

  {
    id: "glycolic-acid",
    name: "Glycolic Acid",
    type: "AHA",
    bestFor: [
      "dull-skin",
      "uneven-skin-tone",
      "acne-scars",
    ],
    avoidFor: [
      "very-sensitive-skin",
    ],
    beginnerFriendly: false,
  },

  {
    id: "lactic-acid",
    name: "Lactic Acid",
    type: "AHA",
    bestFor: [
      "dry-skin",
      "dull-skin",
    ],
    avoidFor: [],
    beginnerFriendly: true,
  },

  {
    id: "mandelic-acid",
    name: "Mandelic Acid",
    type: "AHA",
    bestFor: [
      "acne",
      "hyperpigmentation",
    ],
    avoidFor: [],
    beginnerFriendly: true,
  },

  {
    id: "zinc-pca",
    name: "Zinc PCA",
    type: "Oil Control",
    bestFor: [
      "oily-skin",
      "acne",
    ],
    avoidFor: [],
    beginnerFriendly: true,
  },

  {
    id: "snail-mucin",
    name: "Snail Mucin",
    type: "Repair",
    bestFor: [
      "skin-barrier-damage",
      "acne-scars",
      "dry-skin",
    ],
    avoidFor: [],
    beginnerFriendly: true,
  },

  {
    id: "panthenol",
    name: "Panthenol",
    type: "Barrier Repair",
    bestFor: [
      "dry-skin",
      "sensitive-skin",
      "skin-barrier-damage",
    ],
    avoidFor: [],
    beginnerFriendly: true,
  },

  {
    id: "squalane",
    name: "Squalane",
    type: "Moisturizing",
    bestFor: [
      "dry-skin",
      "skin-barrier-damage",
    ],
    avoidFor: [],
    beginnerFriendly: true,
  },

  {
    id: "caffeine",
    name: "Caffeine",
    type: "Eye Care",
    bestFor: [
      "dark-circles",
      "puffy-eyes",
    ],
    avoidFor: [],
    beginnerFriendly: true,
  },

  {
    id: "rice-extract",
    name: "Rice Extract",
    type: "Brightening",
    bestFor: [
      "dull-skin",
      "uneven-skin-tone",
    ],
    avoidFor: [],
    beginnerFriendly: true,
  },

  {
    id: "cica",
    name: "Centella Asiatica",
    type: "Soothing",
    bestFor: [
      "sensitive-skin",
      "skin-barrier-damage",
      "redness",
    ],
    avoidFor: [],
    beginnerFriendly: true,
  },

  {
    id: "green-tea",
    name: "Green Tea",
    type: "Antioxidant",
    bestFor: [
      "acne",
      "oily-skin",
      "redness",
    ],
    avoidFor: [],
    beginnerFriendly: true,
  },

  {
    id: "aloe-vera",
    name: "Aloe Vera",
    type: "Soothing",
    bestFor: [
      "sensitive-skin",
      "sun-damage",
    ],
    avoidFor: [],
    beginnerFriendly: true,
  },

  {
    id: "hydrocolloid",
    name: "Hydrocolloid",
    type: "Acne Care",
    bestFor: [
      "acne",
      "pimples",
    ],
    avoidFor: [],
    beginnerFriendly: true,
  },
];

export default ingredients;