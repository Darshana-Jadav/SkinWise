const questions = [
  {
    id: 1,
    type: "single",
    key: "skinType",
    title: "What is your skin type?",
    options: [
      { label: "Oily", value: "oily-skin" },
      { label: "Dry", value: "dry-skin" },
      { label: "Combination", value: "combination-skin" },
      { label: "Normal", value: "normal-skin" },
      { label: "Sensitive", value: "sensitive-skin" },
    ],
  },

  {
    id: 2,
    type: "multiple",
    key: "concerns",
    title: "Select your skin concerns",
    options: [
      { label: "Acne", value: "acne" },
      { label: "Pimples", value: "pimples" },
      { label: "Blackheads", value: "blackheads" },
      { label: "Whiteheads", value: "whiteheads" },
      { label: "Acne Scars", value: "acne-scars" },
      { label: "Hyperpigmentation", value: "hyperpigmentation" },
      { label: "Dark Spots", value: "dark-spots" },
      { label: "Melasma", value: "melasma" },
      { label: "PIH", value: "pih" },
      { label: "Open Pores", value: "open-pores" },
      { label: "Fine Lines", value: "fine-lines" },
      { label: "Wrinkles", value: "wrinkles" },
      { label: "Dull Skin", value: "dull-skin" },
      { label: "Uneven Skin Tone", value: "uneven-skin-tone" },
      { label: "Redness", value: "redness" },
      { label: "Dehydration", value: "dehydration" },
      { label: "Dark Circles", value: "dark-circles" },
      { label: "Puffy Eyes", value: "puffy-eyes" },
      { label: "Sun Damage", value: "sun-damage" },
      { label: "Tanning", value: "tanning" },
      { label: "Skin Barrier Damage", value: "skin-barrier-damage" },
    ],
  },

  {
    id: 3,
    type: "single",
    key: "sensitiveSkin",
    title: "Does your skin react easily to products?",
    options: [
      { label: "Yes", value: true },
      { label: "No", value: false },
    ],
  },

  {
    id: 4,
    type: "single",
    key: "ageGroup",
    title: "Select your age group (Optional)",
    optional: true,
    options: [
      { label: "18–25", value: "18-25" },
      { label: "26–35", value: "26-35" },
      { label: "36–45", value: "36-45" },
      { label: "45+", value: "45+" },
    ],
  },

  {
    id: 5,
    type: "single",
    key: "outdoorTime",
    title: "How much time do you spend outdoors? (Optional)",
    optional: true,
    options: [
      { label: "Less than 1 hour", value: "<1" },
      { label: "1–3 hours", value: "1-3" },
      { label: "More than 3 hours", value: ">3" },
    ],
  },
];

export default questions;