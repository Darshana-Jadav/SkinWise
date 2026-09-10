import concernIngredients from "../data/concernIngredients.js";

/* =========================================================
   NORMALISATION

   Quiz values, database slugs and anything typed by hand all
   get folded into one shape: lowercase, hyphen separated.
     "Dark Spots" -> "dark-spots"
     "OILY"       -> "oily"
     "open_pores" -> "open-pores"
========================================================= */

export const normalize = (value) =>
  String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

/*
  Words a user (or an older quiz build) might send that mean the
  same thing as a slug the database actually stores.
*/
const SKIN_TYPE_ALIASES = {
  oily: "oily-skin",
  oiliness: "oily-skin",
  dry: "dry-skin",
  dryness: "dry-skin",
  combination: "combination-skin",
  combo: "combination-skin",
  normal: "normal-skin",
  sensitive: "sensitive-skin",
  sensitivity: "sensitive-skin",
  all: "all-skin-types",
  "all-skin-type": "all-skin-types",
};

const CONCERN_ALIASES = {
  breakouts: "acne",
  "acne-prone": "acne",
  pimple: "pimples",
  "large-pores": "open-pores",
  "enlarged-pores": "open-pores",
  pores: "open-pores",
  dullness: "dull-skin",
  dull: "dull-skin",
  oiliness: "oily-skin",
  dryness: "dry-skin",
  dehydrated: "dehydration",
  sensitivity: "sensitive-skin",
  "barrier-damage": "skin-barrier-damage",
  "damaged-barrier": "skin-barrier-damage",
  "under-eye-circles": "dark-circles",
  "eye-bags": "puffy-eyes",
  pigmentation: "hyperpigmentation",

  /* Both are pigmentation disorders the catalogue treats as hyperpigmentation. */
  melasma: "hyperpigmentation",
  pih: "hyperpigmentation",
  "post-inflammatory-hyperpigmentation": "hyperpigmentation",
};

export const normalizeSkinType = (value) => {
  const slug = normalize(value);
  return SKIN_TYPE_ALIASES[slug] || slug;
};

export const normalizeConcern = (value) => {
  const slug = normalize(value);
  return CONCERN_ALIASES[slug] || slug;
};

/* =========================================================
   SKIN TYPE COMPATIBILITY

   Scores how well a product's skin-type tags suit the user.
   `all-skin-types` is compatible with everyone - without this
   rule roughly half the catalogue could never score.
========================================================= */

const UNIVERSAL = "all-skin-types";

/* Partial credit between types that overlap in practice. */
const PARTIAL_FIT = {
  "combination-skin": { "oily-skin": 18, "normal-skin": 18, "dry-skin": 10 },
  "oily-skin": { "combination-skin": 16 },
  "dry-skin": { "normal-skin": 14, "sensitive-skin": 12 },
  "normal-skin": { "combination-skin": 14, "dry-skin": 12, "oily-skin": 12 },
  "sensitive-skin": { "dry-skin": 12, "normal-skin": 12 },
};

const SKIN_TYPE_EXACT = 30;
const SKIN_TYPE_UNIVERSAL = 22;

export const scoreSkinType = (userSkinType, productSkinTypes) => {
  if (!userSkinType) {
    /* No skin type given: do not reward or punish anyone. */
    return { points: 0, matched: null, conflict: false };
  }

  if (productSkinTypes.includes(userSkinType)) {
    return { points: SKIN_TYPE_EXACT, matched: userSkinType, conflict: false };
  }

  if (productSkinTypes.includes(UNIVERSAL)) {
    return { points: SKIN_TYPE_UNIVERSAL, matched: UNIVERSAL, conflict: false };
  }

  const partial = PARTIAL_FIT[userSkinType] || {};

  let best = 0;
  let bestType = null;

  for (const type of productSkinTypes) {
    if (partial[type] > best) {
      best = partial[type];
      bestType = type;
    }
  }

  if (best > 0) {
    return { points: best, matched: bestType, conflict: false };
  }

  /* Product is tagged only for skin types unlike the user's. */
  return { points: 0, matched: null, conflict: true };
};

/* =========================================================
   SCORING WEIGHTS
========================================================= */

const PRIMARY_CONCERN_POINTS = 25;
const SECONDARY_CONCERN_POINTS = 12;
const MAX_CONCERN_POINTS = 45;

const MAX_INGREDIENT_POINTS = 15;

const SENSITIVE_SAFE_BONUS = 10;
const SENSITIVE_RISK_PENALTY = 15;

const MAX_RATING_POINTS = 5;

/* Below this a product is not worth showing as a real match. */
const RELEVANCE_THRESHOLD = 30;

/* If strict matching returns fewer than this, widen to closest fits. */
const MIN_RESULTS = 6;

/* =========================================================
   READABLE REASONS

   Built from what actually matched on this product, so no two
   products get the same sentence unless they truly matched the
   same things.
========================================================= */

const humanize = (slug) =>
  String(slug)
    .replace(/-/g, " ")
    .replace(/\bskin\b/g, "skin")
    .trim();

const listToSentence = (items) => {
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
};

const buildReasons = ({
  skinTypeMatch,
  matchedConcerns,
  matchedIngredients,
  sensitiveSafe,
  userSkinType,
}) => {
  const reasons = [];

  /* No skin type answered means there is nothing to claim a match against. */
  if (skinTypeMatch === UNIVERSAL) {
    reasons.push("Suitable for all skin types");
  } else if (skinTypeMatch && userSkinType && skinTypeMatch === userSkinType) {
    reasons.push(`Matches your ${humanize(userSkinType)}`);
  } else if (skinTypeMatch) {
    reasons.push(`Works well for ${humanize(skinTypeMatch)}`);
  }

  if (matchedConcerns.length) {
    reasons.push(
      `Targets your ${listToSentence(matchedConcerns.map(humanize))} concern${
        matchedConcerns.length > 1 ? "s" : ""
      }`
    );
  }

  if (matchedIngredients.length) {
    reasons.push(
      `Contains ${listToSentence(matchedIngredients.slice(0, 3).map(humanize))}`
    );
  }

  if (sensitiveSafe) {
    reasons.push("Gentle enough for sensitive skin");
  }

  return reasons;
};

/* =========================================================
   MAIN ENTRY POINT

   `products` are Prisma rows with concerns / ingredients /
   skinTypes included. Nothing here touches the database, which
   keeps it easy to test.
========================================================= */

export const scoreProducts = (products, profile) => {
  const userSkinType = profile.skinType ? normalizeSkinType(profile.skinType) : null;

  /* De-duplicated, order preserved: the first concern is the primary one. */
  const userConcerns = [
    ...new Set((profile.concerns || []).map(normalizeConcern).filter(Boolean)),
  ];

  const treatsSensitive =
    profile.sensitiveSkin === true || userSkinType === "sensitive-skin";

  /* Every active worth looking for, given this profile. */
  const wantedIngredients = new Set();

  for (const concern of userConcerns) {
    for (const ing of concernIngredients[concern] || []) {
      wantedIngredients.add(ing);
    }
  }

  if (userSkinType) {
    for (const ing of concernIngredients[userSkinType] || []) {
      wantedIngredients.add(ing);
    }
  }

  const scored = products.map((product) => {
    const productConcerns = product.concerns.map((c) => normalizeConcern(c.concern.name));
    const productSkinTypes = product.skinTypes.map((s) => normalizeSkinType(s.skinType.name));
    const productIngredients = product.ingredients.map((i) => normalize(i.ingredient.name));

    /* ---- skin type ---- */
    const skin = scoreSkinType(userSkinType, productSkinTypes);

    /* ---- concerns ---- */
    const matchedConcerns = userConcerns.filter((c) => productConcerns.includes(c));

    let concernPoints = 0;

    matchedConcerns.forEach((concern) => {
      /* The user's first concern is what they care about most. */
      concernPoints +=
        concern === userConcerns[0] ? PRIMARY_CONCERN_POINTS : SECONDARY_CONCERN_POINTS;
    });

    concernPoints = Math.min(concernPoints, MAX_CONCERN_POINTS);

    /* ---- ingredients ---- */
    const matchedIngredients = productIngredients.filter((i) => wantedIngredients.has(i));

    const ingredientPoints = wantedIngredients.size
      ? Math.min(
          MAX_INGREDIENT_POINTS,
          (matchedIngredients.length / Math.min(wantedIngredients.size, 4)) *
            MAX_INGREDIENT_POINTS
        )
      : 0;

    /* ---- sensitivity ---- */
    let sensitivityPoints = 0;

    if (treatsSensitive) {
      sensitivityPoints = product.sensitivitySafe
        ? SENSITIVE_SAFE_BONUS
        : -SENSITIVE_RISK_PENALTY;
    }

    /* ---- rating: a tiebreaker, never a reason on its own ---- */
    const ratingPoints = product.rating
      ? (Math.min(product.rating, 5) / 5) * MAX_RATING_POINTS
      : 0;

    const raw =
      skin.points + concernPoints + ingredientPoints + sensitivityPoints + ratingPoints;

    const matchScore = Math.max(0, Math.min(100, Math.round(raw)));

    return {
      ...product,
      matchScore,
      score: matchScore, // kept for any caller still reading `score`
      matchedSkinType: skin.matched,
      matchedConcerns,
      matchedIngredients,
      skinTypeConflict: skin.conflict,
      matchReasons: buildReasons({
        skinTypeMatch: skin.matched,
        matchedConcerns,
        matchedIngredients,
        sensitiveSafe: treatsSensitive && product.sensitivitySafe,
        userSkinType,
      }),
    };
  });

  /* ---------------------------------------------------
     Relevance filter

     A product earns its place by treating something the
     user asked about, or - when no concerns were given -
     by simply suiting their skin type.
  --------------------------------------------------- */
  const isRelevant = (p) => {
    if (p.skinTypeConflict && !p.matchedConcerns.length) return false;

    if (userConcerns.length) {
      return p.matchedConcerns.length > 0 && p.matchScore >= RELEVANCE_THRESHOLD;
    }

    return !p.skinTypeConflict && p.matchScore >= RELEVANCE_THRESHOLD;
  };

  const byScore = (a, b) =>
    b.matchScore - a.matchScore ||
    b.matchedConcerns.length - a.matchedConcerns.length ||
    (b.rating || 0) - (a.rating || 0);

  let results = scored.filter(isRelevant).sort(byScore);
  let usedFallback = false;

  /*
    Nothing matched well enough. Rather than an empty page, fall
    back to whatever is genuinely compatible with their skin,
    clearly flagged so the UI can say so.
  */
  if (results.length < MIN_RESULTS) {
    usedFallback = true;

    const already = new Set(results.map((p) => p.id));

    const closest = scored
      .filter((p) => !already.has(p.id) && !p.skinTypeConflict)
      .sort(byScore)
      .slice(0, MIN_RESULTS - results.length)
      .map((p) => ({ ...p, isFallback: true }));

    results = [...results, ...closest];
  }

  return {
    recommendations: results,
    profile: {
      skinType: userSkinType,
      concerns: userConcerns,
      sensitiveSkin: treatsSensitive,
    },
    usedFallback,
    unknownConcerns: (profile.concerns || [])
      .map(normalizeConcern)
      .filter((c) => c && !concernIngredients[c]),
  };
};

export default scoreProducts;
