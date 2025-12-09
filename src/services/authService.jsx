import api from "./api";

export const registerUser = (registerData) => {
  return api.post("/auth/register", registerData);
};

export const loginUser = (loginData) => {
  return api.post("/auth/login", loginData);
};

export const logout = () => {
  localStorage.removeItem("token");
};
