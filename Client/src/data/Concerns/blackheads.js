import products from "../products";
import blackheadsImg from "../../assets/images/concerns/blackheads.jpg";

const blackheads = {
  slug: "blackheads",
  image: blackheadsImg,

  title: "Blackheads",

  intro:
    "Blackheads are a mild form of acne that develop when pores become clogged with excess oil, dead skin cells, and debris. Unlike whiteheads, the pore remains open, causing the trapped material to oxidize and turn black. They commonly appear on the nose, chin, forehead, and cheeks.",

  symptoms: [
    "Small black or dark-colored bumps",
    "Visible open pores",
    "Rough skin texture",
    "Mostly found on the nose, forehead, and chin",
    "Usually not painful or inflamed",
  ],

  causes: [
    "Excess oil (sebum) production",
    "Dead skin cells clogging pores",
    "Hormonal changes",
    "Using comedogenic skincare or makeup",
    "Poor cleansing habits",
  ],

  riskFactors: [
    "Oily or combination skin",
    "Teenage hormonal changes",
    "Humid climate",
    "Heavy makeup usage",
    "Family history of acne",
  ],

  ingredientsToUse: [
    "Salicylic Acid (BHA)",
    "Niacinamide",
    "Retinol",
    "Clay",
    "Charcoal",
    "Gentle AHA exfoliants",
  ],

  ingredientsToAvoid: [
    "Heavy oils",
    "Comedogenic moisturizers",
    "Harsh scrubs",
    "Alcohol-heavy products",
  ],

  morningRoutine: [
    "Gentle cleanser",
    "Niacinamide serum",
    "Lightweight moisturizer",
    "Broad-spectrum sunscreen SPF 50+",
  ],

  nightRoutine: [
    "Salicylic Acid cleanser",
    "Retinol (2–3 nights weekly if tolerated)",
    "Lightweight moisturizer",
  ],

  lifestyleTips: [
    "Wash your face twice daily.",
    "Avoid touching your face frequently.",
    "Clean makeup brushes regularly.",
    "Remove makeup before sleeping.",
    "Keep pillowcases clean.",
  ],

  foodsToEat: [
    "Fresh fruits",
    "Leafy vegetables",
    "Whole grains",
    "Omega-3 rich foods",
    "Plenty of water",
  ],

  foodsToAvoid: [
    "High-sugar foods",
    "Sugary drinks",
    "Highly processed snacks",
    "Excess dairy if it triggers breakouts",
  ],

  dos: [
    "Use Salicylic Acid regularly.",
    "Keep skin hydrated.",
    "Wear sunscreen daily.",
    "Exfoliate gently once or twice a week.",
  ],

  donts: [
    "Don't squeeze blackheads with fingers.",
    "Don't over-exfoliate.",
    "Don't sleep with makeup on.",
    "Don't use harsh scrubs daily.",
  ],

  commonMistakes: [
    "Scrubbing too aggressively.",
    "Skipping moisturizer.",
    "Using pore strips too often.",
    "Trying to remove every blackhead immediately.",
  ],

  prevention: [
    "Cleanse twice daily.",
    "Use non-comedogenic skincare.",
    "Exfoliate regularly with BHA.",
    "Remove sunscreen and makeup thoroughly.",
  ],

  whenToVisitDerm: [
    "Blackheads don't improve after 2–3 months.",
    "Blackheads become inflamed or painful.",
    "Acne becomes severe.",
    "Scarring begins to develop.",
  ],

  faqs: [
    {
      question: "Why are blackheads black?",
      answer:
        "The dark color is caused by oxidation when trapped oil and dead skin cells are exposed to air. It is not dirt.",
    },
    {
      question: "Can blackheads disappear naturally?",
      answer:
        "Some may clear on their own, but most improve faster with proper cleansing and ingredients like Salicylic Acid.",
    },
    {
      question: "Are pore strips good for blackheads?",
      answer:
        "Pore strips can temporarily remove surface debris but do not prevent new blackheads from forming.",
    },
    {
      question: "Can moisturizer cause blackheads?",
      answer:
        "Non-comedogenic moisturizers usually do not cause blackheads and help maintain a healthy skin barrier.",
    },
    {
      question: "How often should I exfoliate?",
      answer:
        "Using a chemical exfoliant containing Salicylic Acid 2–3 times a week is sufficient for most people.",
    },
    {
      question: "Can blackheads become pimples?",
      answer:
        "Yes. If bacteria multiply inside a clogged pore, a blackhead can develop into an inflamed pimple.",
    },
  ],

  recommendedProducts: products.filter((product) =>
    product.concerns.includes("blackheads")
  ),
};

export default blackheads;