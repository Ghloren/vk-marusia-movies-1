

import api from "./api";
import { AuthInfo, RegisterData, User } from "./types";

export const login = async (credentials: AuthInfo): Promise<User> => {
  const response = await api.post("/auth/login", credentials);
  return response.data;
};

export const logout = async (): Promise<void> => {
  try {
    await api.get("/auth/logout");
    // Очищаем все следы авторизации
    document.cookie = "token=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;";
    localStorage.removeItem("authToken");
  } catch (err) {
    console.error("Logout error:", err);
  }
};

export const register = async (userData: RegisterData): Promise<User> => {
  const response = await api.post("/user", userData);
  return response.data;
};

export const getProfile = async (): Promise<User> => {
  const response = await api.get("/profile");
  return response.data;
};

