import { getRecommendations } from "../services/recommendationService";

export async function recommendProducts(formData) {
  const data = await getRecommendations({
    skinType: formData.skinType,
    concerns: formData.concerns,
  });

  return data;
}