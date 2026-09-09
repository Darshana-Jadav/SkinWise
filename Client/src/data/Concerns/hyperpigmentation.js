import products from "../products";
import hyperpigmentationImg from "../../assets/images/concerns/hyperpigmentation.jpg";

const hyperpigmentation = {
  slug: "hyperpigmentation",
  image: hyperpigmentationImg,

  title: "Hyperpigmentation",

  intro:
    "Hyperpigmentation is a common skin condition where certain areas of the skin become darker than the surrounding skin due to excess melanin production. It can develop after acne, sun exposure, inflammation, hormonal changes, or skin injuries. Although harmless, it may affect confidence and usually requires consistent skincare and sun protection for improvement.",

  symptoms: [
    "Brown, black, or gray patches on the skin",
    "Uneven skin tone",
    "Dark marks left after acne or injuries",
    "Sun spots on exposed areas",
    "Persistent discoloration that fades slowly",
  ],

  causes: [
    "Excess melanin production",
    "Sun exposure and UV damage",
    "Post-inflammatory hyperpigmentation (PIH)",
    "Hormonal changes",
    "Skin irritation or injuries",
  ],

  riskFactors: [
    "Frequent sun exposure",
    "Medium to deeper skin tones",
    "History of acne or eczema",
    "Hormonal fluctuations",
    "Picking at pimples or wounds",
  ],

  ingredientsToUse: [
    "Vitamin C",
    "Niacinamide",
    "Alpha Arbutin",
    "Tranexamic Acid",
    "Azelaic Acid",
    "Kojic Acid",
    "Retinol",
    "Sunscreen (SPF 50+)",
  ],

  ingredientsToAvoid: [
    "Harsh physical scrubs",
    "Strong alcohol-based toners",
    "Products causing skin irritation",
    "Unprotected sun exposure after using active ingredients",
  ],

  morningRoutine: [
    "Gentle cleanser",
    "Vitamin C or Niacinamide serum",
    "Moisturizer",
    "Broad-spectrum sunscreen SPF 50+",
  ],

  nightRoutine: [
    "Gentle cleanser",
    "Alpha Arbutin or Tranexamic Acid serum",
    "Retinol (2–3 nights per week if tolerated)",
    "Moisturizer",
  ],

  lifestyleTips: [
    "Apply sunscreen every day, even indoors.",
    "Reapply sunscreen every 2–3 hours when outdoors.",
    "Avoid picking acne or scabs.",
    "Wear hats or use umbrellas during peak sunlight.",
    "Be patient—pigmentation usually fades gradually.",
  ],

  foodsToEat: [
    "Citrus fruits rich in Vitamin C",
    "Leafy green vegetables",
    "Berries",
    "Tomatoes",
    "Nuts and seeds",
  ],

  foodsToAvoid: [
    "Highly processed foods",
    "Excess sugary snacks",
    "Frequent fried foods",
  ],

  dos: [
    "Use sunscreen daily.",
    "Follow a consistent skincare routine.",
    "Introduce active ingredients gradually.",
    "Keep skin moisturized.",
  ],

  donts: [
    "Don't skip sunscreen.",
    "Don't expect instant results.",
    "Don't combine too many strong actives at once.",
    "Don't pick pimples or dark spots.",
  ],

  commonMistakes: [
    "Using multiple brightening acids together.",
    "Stopping treatment too early.",
    "Ignoring daily sunscreen.",
    "Using products too frequently and damaging the skin barrier.",
  ],

  prevention: [
    "Wear sunscreen daily.",
    "Treat acne early to reduce post-acne marks.",
    "Avoid unnecessary skin trauma.",
    "Maintain a healthy skincare routine.",
  ],

  whenToVisitDerm: [
    "Pigmentation spreads rapidly.",
    "Dark patches change shape or color.",
    "No improvement after 3–6 months of proper skincare.",
    "Pigmentation is associated with an underlying medical condition.",
  ],

  faqs: [
    {
      question: "Can hyperpigmentation be completely removed?",
      answer:
        "Many cases improve significantly with consistent skincare and sun protection, but complete removal depends on the cause and severity.",
    },
    {
      question: "Is sunscreen necessary even indoors?",
      answer:
        "Yes. UVA rays can pass through windows, and daily sunscreen helps prevent existing pigmentation from becoming darker.",
    },
    {
      question: "How long does it take to fade hyperpigmentation?",
      answer:
        "Mild pigmentation may improve within 8–12 weeks, while deeper pigmentation can take several months with consistent treatment.",
    },
  ],

  recommendedProducts: products.filter((product) =>
    product.concerns.includes("hyperpigmentation")
  ),
};

export default hyperpigmentation;