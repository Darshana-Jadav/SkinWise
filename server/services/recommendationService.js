export const calculateRoutine = (products) => {
  const routine = {
    cleanser: null,
    serum: null,
    moisturizer: null,
    sunscreen: null,
    eyeCream: null,
    spotTreatment: null,
  };

  products.forEach((p) => {
    switch (p.category) {
      case "Cleanser":
        if (!routine.cleanser) routine.cleanser = p;
        break;

      case "Serum":
        if (!routine.serum) routine.serum = p;
        break;

      case "Moisturizer":
        if (!routine.moisturizer) routine.moisturizer = p;
        break;

      case "Sunscreen":
        if (!routine.sunscreen) routine.sunscreen = p;
        break;

      case "Eye Cream":
        if (!routine.eyeCream) routine.eyeCream = p;
        break;

      case "Spot Treatment":
        if (!routine.spotTreatment) routine.spotTreatment = p;
        break;
    }
  });

  return routine;
};