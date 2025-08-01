import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { api } from "@/services/api";
import { SignupFormData } from "@/schemas/signupSchema";

export function useSignup() {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  async function signup(data: SignupFormData) {
    setIsLoading(true);
    try {
      await api.post("/api/users/register", data);
      navigate("/verify-code?origin=signup");
    } catch (error) {
      console.error(error);
      toast.error("Erro ao cadastrar! Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  }

  return { signup, isLoading };
}
