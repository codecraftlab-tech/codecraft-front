import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { api } from "@/services/api";
import { LoginFormData } from "@/interfaces/LoginFormData";

export function useLogin() {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  async function login(data: LoginFormData) {
    if (isLoading) return;
    setIsLoading(true);
    try {
      await api.post("/api/auth/login", data);
      navigate("/verify-code?origin=login");
    } catch (error: any) {
      console.error(error.response?.data?.message);
      toast.error(error.response?.data || "E-mail ou senha incorreto!");
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  }

  return { login, isLoading };
}
