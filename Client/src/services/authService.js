import API from "../api/api";

export const register = async (body) => {
  const { data } = await API.post("/auth/register", body);
  return data;
};

export const login = async (body) => {
  const { data } = await API.post("/auth/login", body);

  //localStorage.setItem("token", data.token);

  return data;
};

export const getProfile = async () => {
  const { data } = await API.get("/auth/profile");
  return data;
};

export const logout = () => {
  localStorage.removeItem("token");
};