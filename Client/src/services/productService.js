import API from "../api/api";

export const getProducts = async () => {
  const { data } = await API.get("/products");
  return data;
};

export const getProduct = async (id) => {
  const { data } = await API.get(`/products/${id}`);
  return data;
};

export const searchProducts = async (query) => {
  const { data } = await API.get(`/products/search?q=${query}`);
  return data;
};

export const getProductsByConcern = async (concern) => {
  const { data } = await API.get(`/products/concern/${concern}`);
  return data;
};

export const getProductsByIngredient = async (ingredient) => {
  const { data } = await API.get(`/products/ingredient/${ingredient}`);
  return data;
};

export const getProductsBySkinType = async (skinType) => {
  const { data } = await API.get(`/products/skintype/${skinType}`);
  return data;
};