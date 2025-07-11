import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { api } from "@/services/api";
import { AuthContext } from "@/contexts/AuthContext";

export function useResetPassword() {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { loggedInUser } = useContext(AuthContext);

  async function resetPassword(newPassword: string, urlToken?: string) {
    setIsLoading(true);
    
    const storedToken = JSON.parse(localStorage.getItem("loggedInUser") || "{}")?.token;
    const token = urlToken ?? loggedInUser?.token ?? storedToken;

    if (!token) {
      toast.error("Token não encontrado.");
      setIsLoading(false);
      return;
    }

    const payload = {
      token,
      newPassword,
    };

    try {
      console.log(payload);
      await api.post("/api/auth/password/reset", payload);
      navigate("/login");
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.message || "Erro ao redefinir senha");
    } finally {
      setIsLoading(false);
    }
  }

  return { resetPassword, isLoading };
}
