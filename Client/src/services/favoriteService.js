import API from "../api/api";

export const getFavorites = async () => {
  const { data } = await API.get("/favorites");
  return data;
};

export const addFavorite = async (productId) => {
  const { data } = await API.post("/favorites", {
    productId,
  });

  return data;
};

export const removeFavorite = async (favoriteId) => {
  const { data } = await API.delete(`/favorites/${favoriteId}`);
  return data;
};