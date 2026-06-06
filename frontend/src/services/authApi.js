import apiClient from "./apiClient";

export const registerUser = (userData) => apiClient.post("/auth/register", userData);

export const loginUser = (credentials) => apiClient.post("/auth/login", credentials);
