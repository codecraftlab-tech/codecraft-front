// src/services/api.ts
import { LoggedInUser } from "@/interfaces/LoggedInUser";
import axios, { InternalAxiosRequestConfig } from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  try {
    const loggedInUserJSON = localStorage.getItem("loggedInUser");
    const parsedLoggedInUser: LoggedInUser = JSON.parse(
      loggedInUserJSON || '""'
    );

    if (parsedLoggedInUser?.token) {
      config.headers.set("Authorization", `Bearer ${parsedLoggedInUser.token}`);
    }
  } catch (error) {
    console.error("Erro ao recuperar token do localStorage:", error);
  }

  return config;
});

export { api };
