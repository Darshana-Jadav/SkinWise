import products from "../products";
import sunDamageImg from "../../assets/images/concerns/sun-damage.jpg";

const sunDamage = {
  slug: "sun-damage",
  image: sunDamageImg,

  title: "Sun Damage",

  intro:
    "Sun damage refers to skin changes caused by prolonged exposure to ultraviolet (UV) radiation from the sun or artificial tanning devices. It can lead to tanning, sunburn, pigmentation, premature aging, uneven skin tone, reduced collagen production, and an increased risk of skin cancer over time.",

  overview:
    "While sunlight is essential for vitamin D production, excessive UV exposure damages skin cells at the DNA level. This damage accumulates gradually throughout life and often becomes visible years later as wrinkles, dark spots, rough texture, enlarged pores, and loss of skin elasticity.",

  howItDevelops:
    "Ultraviolet radiation penetrates the skin and generates free radicals that damage proteins, lipids, and DNA. UVB mainly affects the outer skin layers and causes sunburn, while UVA penetrates deeper into the dermis where it breaks down collagen and elastin. Repeated exposure overwhelms the skin's repair mechanisms, leading to visible signs of photoaging and pigmentation.",

  scientificExplanation:
    "Sun damage results from chronic exposure to UVA and UVB radiation. UVB primarily causes DNA mutations and sunburn, whereas UVA generates reactive oxygen species (ROS), accelerates collagen degradation through matrix metalloproteinases (MMPs), and contributes significantly to premature aging and hyperpigmentation.",

  types: [
    {
      name: "Sunburn",
      description:
        "Acute skin inflammation caused mainly by excessive UVB exposure."
    },
    {
      name: "Photoaging",
      description:
        "Premature aging caused by years of cumulative UV exposure."
    },
    {
      name: "Solar Lentigines",
      description:
        "Flat brown sun spots that develop after repeated UV exposure."
    },
    {
      name: "Actinic Damage",
      description:
        "Long-term UV-induced skin damage that may increase skin cancer risk."
    }
  ],

  affectedAreas: [
    "Face",
    "Neck",
    "Hands",
    "Arms",
    "Chest",
    "Shoulders"
  ],

  severity: "Mild to Severe",

  symptoms: [
    "Sunburn",
    "Tanning",
    "Dark spots",
    "Uneven pigmentation",
    "Fine lines",
    "Wrinkles",
    "Rough skin texture",
    "Loss of elasticity",
    "Redness"
  ],

  causes: [
    "Excessive sun exposure",
    "Skipping sunscreen",
    "Outdoor work",
    "Tanning beds",
    "High UV index",
    "Repeated sunburns"
  ],

  riskFactors: [
    "Fair skin",
    "Outdoor occupations",
    "Living in sunny climates",
    "Frequent outdoor sports",
    "History of sunburns",
    "Not wearing protective clothing"
  ],

  ingredientsToUse: [
    "Vitamin C",
    "Niacinamide",
    "Retinol",
    "Ceramides",
    "Peptides",
    "Vitamin E",
    "Alpha Arbutin",
    "Tranexamic Acid"
  ],

  ingredientSpotlight: [
    {
      ingredient: "Vitamin C",
      benefit:
        "Neutralizes free radicals and brightens UV-induced pigmentation."
    },
    {
      ingredient: "Niacinamide",
      benefit:
        "Strengthens the skin barrier and improves uneven skin tone."
    },
    {
      ingredient: "Retinol",
      benefit:
        "Stimulates collagen production and improves photoaged skin."
    },
    {
      ingredient: "Peptides",
      benefit:
        "Support collagen synthesis and improve skin firmness."
    }
  ],

  ingredientScience: [
    {
      ingredient: "Vitamin C",
      worksBy:
        "Acts as a powerful antioxidant that neutralizes UV-generated free radicals while supporting collagen synthesis."
    },
    {
      ingredient: "Retinol",
      worksBy:
        "Increases epidermal cell turnover and stimulates fibroblasts to produce more collagen."
    },
    {
      ingredient: "Niacinamide",
      worksBy:
        "Reduces pigment transfer, improves barrier function, and decreases inflammation after UV exposure."
    },
    {
      ingredient: "Peptides",
      worksBy:
        "Signal skin cells to produce collagen and elastin, improving skin repair over time."
    }
  ],

  ingredientsToAvoid: [
    "Harsh physical scrubs on sunburned skin",
    "High-strength acids on irritated skin",
    "Alcohol-heavy products",
    "Strong fragrances on inflamed skin"
  ],

  morningRoutine: [
    "Gentle cleanser",
    "Vitamin C serum",
    "Moisturizer",
    "Broad-spectrum SPF 50 sunscreen",
    "Reapply sunscreen every 2–3 hours outdoors"
  ],

  nightRoutine: [
    "Gentle cleanser",
    "Niacinamide or Retinol (only after sunburn has healed)",
    "Barrier repair moisturizer"
  ],

  tipsForDifferentSkinTypes: {
    oilySkin: [
      "Use lightweight gel sunscreens.",
      "Choose non-comedogenic SPF products."
    ],

    drySkin: [
      "Use moisturizing sunscreens with ceramides or hyaluronic acid."
    ],

    sensitiveSkin: [
      "Choose mineral sunscreens containing zinc oxide or titanium dioxide."
    ]
  },

  lifestyleTips: [
    "Avoid direct sunlight between 10 AM and 4 PM.",
    "Wear sunglasses with UV protection.",
    "Use wide-brimmed hats outdoors.",
    "Seek shade whenever possible.",
    "Reapply sunscreen every two hours.",
    "Check the daily UV index before prolonged outdoor activities."
  ],

  dailyHabitsChecklist: [
    "✓ Wear SPF every day",
    "✓ Reapply sunscreen",
    "✓ Wear protective clothing",
    "✓ Stay hydrated",
    "✓ Seek shade during peak UV hours"
  ],

  foodsToEat: [
    "Tomatoes",
    "Carrots",
    "Leafy greens",
    "Berries",
    "Citrus fruits",
    "Fatty fish",
    "Nuts",
    "Green tea"
  ],

  foodsToAvoid: [
    "Excess alcohol",
    "Highly processed foods",
    "Excess sugar"
  ],

  dos: [
    "Apply sunscreen every day.",
    "Wear protective clothing outdoors.",
    "Treat sunburn promptly.",
    "Stay hydrated.",
    "Perform regular skin self-checks."
  ],

  donts: [
    "Don't intentionally tan.",
    "Don't skip sunscreen on cloudy days.",
    "Don't peel sunburned skin.",
    "Don't use tanning beds.",
    "Don't ignore changing moles."
  ],

  commonMistakes: [
    "Thinking darker skin doesn't need sunscreen.",
    "Applying too little sunscreen.",
    "Forgetting to reapply sunscreen.",
    "Ignoring UV exposure indoors near windows.",
    "Believing sunscreen is only needed during summer."
  ],

    prevention: [
    "Apply broad-spectrum SPF 30 or higher every day.",
    "Reapply sunscreen every 2 hours when outdoors and after swimming or sweating.",
    "Wear protective clothing, sunglasses, and wide-brimmed hats.",
    "Seek shade during peak UV hours (10 AM–4 PM).",
    "Avoid tanning beds.",
    "Use antioxidant-rich skincare to help reduce oxidative stress.",
    "Perform monthly skin self-examinations.",
    "Visit a dermatologist for regular skin checks if you have high sun exposure or a family history of skin cancer."
  ],

  medicalTreatments: [
    "Prescription Retinoids",
    "Topical Hydroquinone (for sun-induced pigmentation under dermatologist supervision)",
    "Topical Azelaic Acid",
    "Topical Tranexamic Acid",
    "Topical 5-Fluorouracil for certain precancerous lesions (prescription only)",
    "Imiquimod cream for selected actinic lesions"
  ],

  professionalTreatments: [
    "Chemical Peels",
    "Fractional Laser Resurfacing",
    "Intense Pulsed Light (IPL)",
    "Microneedling",
    "Cryotherapy for actinic keratoses",
    "Photodynamic Therapy (PDT)"
  ],

  uvIndexGuide: [
    {
      level: "0–2 (Low)",
      recommendation:
        "Minimal protection is needed, though sunscreen is still recommended for daily skincare."
    },
    {
      level: "3–5 (Moderate)",
      recommendation:
        "Wear sunscreen, sunglasses, and seek shade during prolonged outdoor exposure."
    },
    {
      level: "6–7 (High)",
      recommendation:
        "Limit midday sun exposure and reapply sunscreen regularly."
    },
    {
      level: "8–10 (Very High)",
      recommendation:
        "Avoid direct sunlight during peak hours and wear full protective clothing."
    },
    {
      level: "11+ (Extreme)",
      recommendation:
        "Take maximum precautions because skin damage can occur within minutes."
    }
  ],

  spfGuide: {
    spf30:
      "Blocks approximately 97% of UVB rays when applied correctly.",
    spf50:
      "Blocks approximately 98% of UVB rays and is often recommended for prolonged outdoor exposure.",
    note:
      "Higher SPF does not mean all-day protection. Reapplication remains essential."
  },

  seasonalCare: {
    summer: [
      "Reapply sunscreen every 2 hours.",
      "Wear breathable protective clothing.",
      "Stay hydrated."
    ],

    winter: [
      "Continue wearing sunscreen because UVA rays remain present year-round.",
      "Use richer moisturizers to repair the skin barrier."
    ],

    monsoon: [
      "UV rays still penetrate clouds, so continue using sunscreen daily.",
      "Choose lightweight, water-resistant sunscreens if needed."
    ]
  },

  timeline:
    "A mild sunburn typically heals within 3–7 days. Improvements in pigmentation and photoaging generally require 8–16 weeks of consistent skincare, while deeper UV damage may require professional treatment and several months of recovery.",

  mythsAndFacts: [
    {
      myth: "You only need sunscreen on sunny days.",
      fact:
        "Up to 80% of UV rays can penetrate clouds, making sunscreen important even on overcast days."
    },
    {
      myth: "People with darker skin cannot get sun damage.",
      fact:
        "Melanin provides some natural protection but does not prevent sun damage, pigmentation, or skin cancer."
    },
    {
      myth: "One application of sunscreen lasts all day.",
      fact:
        "Sunscreen should generally be reapplied every two hours and after swimming or sweating."
    },
    {
      myth: "Sun damage disappears once the tan fades.",
      fact:
        "Many UV-induced changes occur beneath the surface and accumulate over time."
    },
    {
      myth: "Glass completely blocks UV rays.",
      fact:
        "Standard window glass blocks most UVB rays but allows a significant amount of UVA to pass through."
    }
  ],

  whenToVisitDerm: [
    "A sunburn causes severe blistering or widespread pain.",
    "You notice new or changing moles.",
    "Dark spots continue to increase despite sun protection.",
    "A skin lesion bleeds, doesn't heal, or changes in appearance.",
    "Persistent rough patches develop after years of sun exposure."
  ],

  faqs: [
    {
      question: "What is the difference between UVA and UVB rays?",
      answer:
        "UVA rays penetrate deeper into the skin and contribute mainly to premature aging, while UVB rays primarily affect the surface and are the main cause of sunburn."
    },
    {
      question: "Can sun damage be reversed?",
      answer:
        "Some effects, such as pigmentation and fine lines, can improve with skincare and professional treatments. However, certain DNA damage and collagen loss may not be completely reversible."
    },
    {
      question: "How much sunscreen should I apply to my face?",
      answer:
        "A commonly used guideline is approximately two finger lengths of sunscreen for the face and neck, though the exact amount depends on the product and coverage area."
    },
    {
      question: "Should sunscreen be worn indoors?",
      answer:
        "If you're near windows or receive significant daylight exposure indoors, daily sunscreen is still recommended because UVA rays can pass through glass."
    },
    {
      question: "Which ingredients help repair sun damage?",
      answer:
        "Vitamin C, retinoids, niacinamide, peptides, ceramides, and broad-spectrum sunscreen are among the most commonly recommended ingredients."
    },
    {
      question: "Can sunscreen prevent wrinkles?",
      answer:
        "Daily sunscreen helps reduce UV-induced collagen breakdown, making it one of the most effective ways to prevent premature wrinkles."
    },
    {
      question: "Does tanning protect the skin?",
      answer:
        "No. A tan is a sign that the skin has responded to UV exposure and already experienced damage."
    },
    {
      question: "How long does sun damage take to appear?",
      answer:
        "Some effects, like sunburn, appear within hours, while pigmentation, wrinkles, and photoaging often develop gradually over years."
    },
    {
      question: "Can children develop sun damage?",
      answer:
        "Yes. UV exposure during childhood contributes significantly to cumulative lifetime sun damage, making sun protection important from an early age."
    },
    {
      question: "What's the best way to prevent sun damage?",
      answer:
        "Use broad-spectrum sunscreen daily, reapply it regularly, wear protective clothing, seek shade during peak UV hours, and avoid tanning beds."
    }
  ],

  recommendedProducts: products.filter((product) =>
    product.concerns.includes("sun damage")
  ),
};

export default sunDamage;