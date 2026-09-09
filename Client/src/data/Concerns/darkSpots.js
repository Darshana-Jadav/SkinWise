import products from "../products";
import darkSpotsImg from "../../assets/images/concerns/dark-spots.jpg";

const darkSpots = {
  slug: "dark-spots",
  image: darkSpotsImg,

  title: "Dark Spots",

  intro:
    "Dark spots, also known as sun spots, age spots, or post-inflammatory marks, are small areas of increased pigmentation that appear darker than the surrounding skin. They commonly develop after acne, sun exposure, insect bites, or minor skin injuries. While harmless, they can take weeks or even months to fade without proper skincare.",

  symptoms: [
    "Small brown, black, or tan spots",
    "Flat patches darker than surrounding skin",
    "Marks left behind after acne heals",
    "Spots on the face, neck, shoulders, or hands",
    "Uneven skin appearance",
  ],

  causes: [
    "Excessive sun exposure",
    "Post-acne marks",
    "Skin injuries or inflammation",
    "Aging",
    "Overproduction of melanin",
  ],

  riskFactors: [
    "Frequent UV exposure",
    "History of acne",
    "Darker skin tones",
    "Not wearing sunscreen",
    "Picking at pimples or scabs",
  ],

  ingredientsToUse: [
    "Vitamin C",
    "Niacinamide",
    "Alpha Arbutin",
    "Tranexamic Acid",
    "Azelaic Acid",
    "Kojic Acid",
    "Retinol",
    "Sunscreen SPF 50+",
  ],

  ingredientsToAvoid: [
    "Harsh scrubs",
    "Products causing irritation",
    "Strong alcohol-based toners",
    "Over-exfoliation",
  ],

  morningRoutine: [
    "Gentle cleanser",
    "Vitamin C serum",
    "Moisturizer",
    "Broad-spectrum sunscreen SPF 50+",
  ],

  nightRoutine: [
    "Gentle cleanser",
    "Alpha Arbutin or Tranexamic Acid serum",
    "Retinol (2–3 nights weekly)",
    "Moisturizer",
  ],

  lifestyleTips: [
    "Wear sunscreen every day.",
    "Avoid picking acne or scabs.",
    "Protect skin with hats when outdoors.",
    "Maintain a consistent skincare routine.",
    "Be patient—dark spots fade gradually.",
  ],

  foodsToEat: [
    "Citrus fruits",
    "Leafy greens",
    "Berries",
    "Tomatoes",
    "Nuts and seeds",
  ],

  foodsToAvoid: [
    "Highly processed foods",
    "Excess sugar",
    "Frequent fried foods",
  ],

  dos: [
    "Use sunscreen daily.",
    "Use brightening ingredients consistently.",
    "Keep your skin moisturized.",
    "Patch test new skincare products.",
  ],

  donts: [
    "Don't pick pimples.",
    "Don't skip sunscreen.",
    "Don't use multiple strong actives together.",
    "Don't expect overnight improvement.",
  ],

  commonMistakes: [
    "Stopping treatment too early.",
    "Using too many exfoliating acids.",
    "Ignoring sun protection.",
    "Using DIY remedies that irritate the skin.",
  ],

  prevention: [
    "Treat acne early.",
    "Avoid unnecessary sun exposure.",
    "Wear sunscreen daily.",
    "Avoid picking at skin lesions.",
  ],

  whenToVisitDerm: [
    "Dark spots increase rapidly.",
    "Spots change in size, color, or shape.",
    "No improvement after several months.",
    "You're unsure whether the spot is harmless.",
  ],

  faqs: [
    {
      question: "Are dark spots permanent?",
      answer:
        "Most dark spots gradually fade with proper skincare and sun protection, although deeper pigmentation may take several months.",
    },
    {
      question: "Can sunscreen help fade dark spots?",
      answer:
        "Yes. Sunscreen prevents existing spots from becoming darker and allows brightening ingredients to work more effectively.",
    },
    {
      question: "Can acne leave permanent dark spots?",
      answer:
        "Acne commonly leaves temporary dark marks. Severe acne may also cause permanent scars, which are different from dark spots.",
    },
  ],

  recommendedProducts: products.filter((product) =>
    product.concerns.includes("dark spots")
  ),
};

export default darkSpots;