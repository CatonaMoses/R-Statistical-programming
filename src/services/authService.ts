// src/services/authService.ts

const API_URL = "https://ensuloschoolbackend.onrender.com/api/auth";

export interface LoginResponse {
  status: number;
  message: string;
  data?: {
    token: string;
  };
}

export async function login(username: string, password: string): Promise<LoginResponse> {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    throw new Error("Failed to login");
  }

  return response.json();
}
