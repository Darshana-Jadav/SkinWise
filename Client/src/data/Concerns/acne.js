import acneImg from "../../assets/images/concerns/acne.jpg";

import products from "../products";

const acne = {
  slug: "acne",
  image: acneImg,

  title: "Acne",

  intro:
    "Acne is one of the most common skin conditions. It develops when pores become clogged with excess oil, dead skin cells, and bacteria.",

  symptoms: [
    "Whiteheads",
    "Blackheads",
    "Papules",
    "Pustules",
    "Painful cysts",
    "Redness and inflammation",
  ],

  causes: [
    "Excess sebum production",
    "Clogged pores",
    "Hormonal changes",
    "Bacteria (C. acnes)",
    "Stress",
  ],

  riskFactors: [
    "Teenage years",
    "PCOS",
    "Oily skin",
    "Family history",
    "Humid weather",
  ],

  ingredientsToUse: [
    "Salicylic Acid",
    "Niacinamide",
    "Adapalene",
    "Sulfur",
    "Zinc PCA",
    "Benzoyl Peroxide",
    "Azelaic Acid",
    "Retinol",
  ],

  ingredientsToAvoid: [
    "Heavy oils",
    "harsh scrubs",
    "Fragrance (if sensitive)",
    "Alcohol-based products",
  ],

  morningRoutine: [
    "Gentle cleanser",
    "Niacinamide serum",
    "Oil-free moisturizer",
    "Broad spectrum sunscreen SPF 50",
  ],

  nightRoutine: [
    "Gentle cleanser",
    "Salicylic Acid or Retinol",
    "Moisturizer",
  ],

  lifestyleTips: [
    "Sleep 7–9 hours",
    "remove makeup before bed",
    "use sunscreen", 
    "avoid over-cleansing",
    "Avoid touching your face frequently.",
    "Wash pillowcases regularly.",
    "Stay hydrated.",
    "Manage stress.",
  ],

  foodsToEat: [
    "Leafy vegetables",
    "Fruits",
    "Omega-3 rich foods",
    "Whole grains",
  ],

  foodsToAvoid: [
    "Sugary drinks",
    "High glycemic foods",
    "Excess dairy (if it triggers acne)",
  ],

  dos: [
    "Wear sunscreen daily.",
    "Use non-comedogenic products.",
    "Patch test new products.",
  ],

  donts: [
    "Don't pop pimples.",
    "Don't over-exfoliate.",
    "Don't skip moisturizer.",
  ],

  commonMistakes: [
    "Using too many active ingredients together.",
    "Expecting overnight results.",
    "Skipping sunscreen.",
  ],

  prevention: [
    "Cleanse twice daily.",
    "Remove makeup before sleeping.",
    "Keep skincare routine consistent.",
  ],

  whenToVisitDerm: [
    "Painful cystic acne",
    "Acne scars",
    "No improvement after 8-12 weeks",
  ],

  faqs: [
    {
      question: "Does chocolate cause acne?",
      answer:
        "Chocolate alone doesn't directly cause acne, but high-sugar diets may worsen breakouts.",
    },
    {
      question: "Can moisturizer cause acne?",
      answer:
        "No, using a non-comedogenic moisturizer actually helps maintain the skin barrier.",
    },
  ],

  recommendedProducts: products.filter((product) =>
    product.concerns.includes("acne")
  ),
};

export default acne;