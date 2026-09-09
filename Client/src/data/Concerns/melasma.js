import products from "../products";
import melasmaImg from "../../assets/images/concerns/melasma.jpg";

const melasma = {
  slug: "melasma",
  image: melasmaImg,

  title: "Melasma",

  intro:
    "Melasma is a common pigmentation disorder that causes symmetrical brown or gray-brown patches on the face. It is strongly linked to hormonal changes, sun exposure, and genetics. While melasma is harmless, it often requires long-term treatment and diligent sun protection to manage effectively.",

  symptoms: [
    "Brown or gray-brown patches on the face",
    "Symmetrical pigmentation on both sides of the face",
    "Dark patches on cheeks, forehead, nose, upper lip, or chin",
    "Pigmentation that worsens with sun exposure",
    "Smooth skin without itching or pain",
  ],

  causes: [
    "Hormonal changes (pregnancy, PCOS, birth control pills)",
    "Excessive UV exposure",
    "Genetic predisposition",
    "Heat exposure",
    "Certain medications that increase sun sensitivity",
  ],

  riskFactors: [
    "Women between 20–50 years",
    "Pregnancy",
    "PCOS or hormonal imbalance",
    "Family history of melasma",
    "Frequent sun exposure",
    "Medium to darker skin tones",
  ],

  ingredientsToUse: [
    "Tranexamic Acid",
    "Alpha Arbutin",
    "Niacinamide",
    "Vitamin C",
    "Azelaic Acid",
    "Kojic Acid",
    "Retinol",
    "Broad-spectrum Sunscreen SPF 50+",
  ],

  ingredientsToAvoid: [
    "Harsh exfoliants",
    "Strong alcohol-based skincare",
    "Overusing AHAs and BHAs",
    "Skipping sunscreen",
  ],

  morningRoutine: [
    "Gentle cleanser",
    "Vitamin C or Niacinamide serum",
    "Moisturizer",
    "Broad-spectrum sunscreen SPF 50+",
  ],

  nightRoutine: [
    "Gentle cleanser",
    "Tranexamic Acid or Alpha Arbutin serum",
    "Retinol (2–3 nights weekly if tolerated)",
    "Moisturizer",
  ],

  lifestyleTips: [
    "Wear sunscreen every day and reapply every 2–3 hours.",
    "Use a wide-brimmed hat outdoors.",
    "Avoid prolonged heat exposure.",
    "Maintain hormonal health through regular medical checkups.",
    "Be consistent with your skincare routine.",
  ],

  foodsToEat: [
    "Citrus fruits",
    "Leafy vegetables",
    "Berries",
    "Tomatoes",
    "Omega-3 rich foods",
  ],

  foodsToAvoid: [
    "Highly processed foods",
    "Excess sugar",
    "Frequent junk food consumption",
  ],

  dos: [
    "Use sunscreen daily.",
    "Wear protective clothing outdoors.",
    "Use brightening ingredients consistently.",
    "Consult a dermatologist for persistent melasma.",
  ],

  donts: [
    "Don't skip sunscreen even on cloudy days.",
    "Don't expect quick results.",
    "Don't use bleaching creams without medical advice.",
    "Don't aggressively scrub pigmented areas.",
  ],

  commonMistakes: [
    "Using multiple active ingredients together.",
    "Stopping treatment after slight improvement.",
    "Ignoring sun protection.",
    "Using homemade remedies that irritate the skin.",
  ],

  prevention: [
    "Apply sunscreen daily.",
    "Avoid unnecessary sun exposure.",
    "Wear hats and sunglasses outdoors.",
    "Manage hormonal conditions with medical guidance.",
  ],

  whenToVisitDerm: [
    "Pigmentation spreads rapidly.",
    "Over-the-counter products don't help after several months.",
    "Pigmentation becomes very dark or uneven.",
    "Melasma significantly affects self-confidence.",
  ],

  faqs: [
    {
      question: "Can melasma be cured permanently?",
      answer:
        "Melasma can be controlled effectively, but it may return if triggers such as sunlight or hormonal changes are not managed.",
    },
    {
      question: "Does pregnancy cause melasma?",
      answer:
        "Yes. Hormonal changes during pregnancy commonly trigger melasma, often called the 'mask of pregnancy.'",
    },
    {
      question: "Is sunscreen enough to treat melasma?",
      answer:
        "Sunscreen is essential but usually works best when combined with targeted brightening ingredients prescribed or recommended by a dermatologist.",
    },
  ],

  recommendedProducts: products.filter((product) =>
    product.concerns.includes("melasma")
  ),
};

export default melasma;