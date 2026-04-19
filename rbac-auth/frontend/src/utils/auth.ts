import api from "../api/axios";

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  role: "USER" | "ADMIN";
}

export interface AuthResponse {
  token: string;
  role: string;
}

export const loginUser = async (data: LoginData): Promise<AuthResponse> => {
  const response = await api.post("/auth/login", data);
  return response.data;
};

export const registerUser = async (data: RegisterData): Promise<void> => {
  await api.post("/auth/register", data);
};