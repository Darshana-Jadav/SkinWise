import { getRecommendations } from "../services/recommendationService";

/*
  Passes the whole quiz profile to the API.

  sensitiveSkin used to be dropped here, so the "does your skin react
  easily?" answer never reached the scoring engine.
*/
export async function recommendProducts(formData) {
  return getRecommendations({
    skinType: formData.skinType,
    concerns: formData.concerns,
    sensitiveSkin: formData.sensitiveSkin,
  });
}
