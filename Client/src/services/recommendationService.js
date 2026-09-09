import API from "../api/api";

export const getRecommendations = async (body) => {
  const { data } = await API.post("/recommend", body);
  return data;
};