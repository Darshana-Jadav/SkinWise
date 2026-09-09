import products from "../products";
import whiteheadsImg from "../../assets/images/concerns/whiteheads.jpg";

const whiteheads = {
  slug: "whiteheads",
  image: whiteheadsImg,

  title: "Whiteheads",

  intro:
    "Whiteheads are a common form of acne that occur when hair follicles become clogged with excess oil (sebum), dead skin cells, and bacteria. Unlike blackheads, the pore remains closed, preventing the trapped material from oxidizing. This results in small white or flesh-colored bumps that are commonly seen on the face, chest, shoulders, and back.",

  overview:
    "Whiteheads are considered non-inflammatory acne lesions, although they can become inflamed if bacteria multiply inside the clogged pore. They are very common during puberty due to hormonal changes but can affect people of all ages.",

  howItDevelops:
    "Every pore contains a hair follicle and an oil gland. Normally, sebum travels to the skin's surface through the pore to keep it moisturized. When excess oil mixes with dead skin cells, the pore becomes blocked. If the pore stays closed, the trapped oil remains beneath the skin and forms a whitehead. If bacteria such as Cutibacterium acnes multiply inside the clogged pore, inflammation can develop and turn the whitehead into a pimple.",

  types: [
    {
      name: "Closed Comedones",
      description:
        "The most common type of whitehead where the pore remains closed and appears as a small white bump."
    },
    {
      name: "Microcomedones",
      description:
        "Very tiny clogged pores that are invisible to the naked eye but can later develop into acne lesions."
    }
  ],

  affectedAreas: [
    "Forehead",
    "Nose",
    "Chin",
    "Cheeks",
    "Jawline",
    "Chest",
    "Shoulders",
    "Back"
  ],

  severity: "Mild to Moderate",

  symptoms: [
    "Small white bumps",
    "Closed clogged pores",
    "Rough skin texture",
    "Clusters of tiny bumps",
    "Occasional redness if irritated"
  ],

  causes: [
    "Excess sebum production",
    "Dead skin cell buildup",
    "Hormonal changes",
    "Poor makeup removal",
    "Comedogenic skincare products",
    "Sweat mixed with oil",
  ],

  riskFactors: [
    "Oily skin",
    "Puberty",
    "PCOS",
    "Family history of acne",
    "Hot and humid climates",
    "Stress",
  ],

  ingredientsToUse: [
    "Salicylic Acid",
    "Retinol",
    "Niacinamide",
    "Benzoyl Peroxide",
    "Azelaic Acid",
    "Clay",
  ],

  ingredientsToAvoid: [
    "Heavy oils",
    "Petroleum-heavy creams",
    "Comedogenic makeup",
    "Harsh alcohol-based toners",
  ],

  morningRoutine: [
    "Gentle cleanser",
    "Niacinamide serum",
    "Oil-free moisturizer",
    "Broad-spectrum sunscreen SPF 50+",
  ],

  nightRoutine: [
    "Gentle cleanser",
    "Salicylic Acid serum",
    "Retinol (2–3 nights weekly)",
    "Lightweight moisturizer",
  ],

  lifestyleTips: [
    "Wash your face twice daily.",
    "Always remove makeup before sleeping.",
    "Clean your pillowcases regularly.",
    "Avoid touching your face unnecessarily.",
    "Drink enough water every day.",
    "Exercise regularly and shower afterward.",
  ],

  foodsToEat: [
    "Leafy vegetables",
    "Fresh fruits",
    "Whole grains",
    "Omega-3 rich foods",
    "Nuts",
    "Seeds",
  ],

  foodsToAvoid: [
    "Sugary drinks",
    "Highly processed foods",
    "Excess dairy (if it triggers acne)",
    "Frequent fast food",
  ],

  dos: [
    "Use non-comedogenic skincare.",
    "Wear sunscreen daily.",
    "Be patient with active ingredients.",
    "Follow a consistent skincare routine.",
  ],

  donts: [
    "Don't squeeze whiteheads.",
    "Don't over-exfoliate.",
    "Don't sleep with makeup on.",
    "Don't skip moisturizer.",
  ],

  commonMistakes: [
    "Using too many acne treatments together.",
    "Picking whiteheads with fingernails.",
    "Overwashing the face.",
    "Ignoring sunscreen.",
    "Stopping treatment after only a few weeks.",
  ],

  prevention: [
    "Cleanse twice daily.",
    "Exfoliate gently using Salicylic Acid.",
    "Use oil-free skincare products.",
    "Remove makeup completely before bed.",
    "Keep your skincare routine simple and consistent.",
  ],

  medicalTreatments: [
    "Prescription Retinoids",
    "Chemical Peels",
    "Professional Comedone Extraction",
    "Benzoyl Peroxide Treatment",
    "Dermatologist-prescribed topical antibiotics if inflamed",
  ],

  timeline:
    "Most whiteheads begin improving within 4–8 weeks of consistent skincare. Severe or persistent cases may require professional treatment.",

  mythsAndFacts: [
    {
      myth: "Whiteheads are caused by dirty skin.",
      fact: "Whiteheads develop because of clogged pores, excess oil, hormones, and dead skin—not simply because the skin is dirty."
    },
    {
      myth: "Popping whiteheads makes them heal faster.",
      fact: "Picking or squeezing whiteheads increases the risk of infection, inflammation, and permanent scars."
    },
    {
      myth: "Moisturizer causes acne.",
      fact: "Oil-free, non-comedogenic moisturizers actually help protect the skin barrier."
    }
  ],

  whenToVisitDerm: [
    "Whiteheads continue despite 2–3 months of treatment.",
    "They become painful or inflamed.",
    "Acne starts leaving scars.",
    "Over-the-counter products are ineffective.",
  ],

  faqs: [
    {
      question: "What is the difference between whiteheads and blackheads?",
      answer:
        "Whiteheads have closed pores, while blackheads have open pores that allow trapped oil to oxidize and turn black."
    },
    {
      question: "Should I pop whiteheads?",
      answer:
        "No. Popping whiteheads can introduce bacteria, increase inflammation, and lead to permanent acne scars."
    },
    {
      question: "How long do whiteheads take to disappear?",
      answer:
        "With a consistent skincare routine, most whiteheads improve within 4–8 weeks, although stubborn cases may take longer."
    },
    {
      question: "Can sunscreen cause whiteheads?",
      answer:
        "Only if the sunscreen is comedogenic. Use lightweight, non-comedogenic sunscreens suitable for acne-prone skin."
    },
    {
      question: "Can stress cause whiteheads?",
      answer:
        "Stress doesn't directly cause whiteheads but can increase hormone levels that stimulate oil production and worsen acne."
    },
    {
      question: "Which ingredient works best for whiteheads?",
      answer:
        "Salicylic Acid is considered one of the most effective ingredients because it penetrates into pores and dissolves excess oil and dead skin cells."
    },
  ],

  recommendedProducts: products.filter((product) =>
    product.concerns.includes("whiteheads")
  ),
};

export default whiteheads;