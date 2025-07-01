import { api } from "@/services/api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export function useForgotPassword() {
  const navigate = useNavigate();

  async function requestPasswordReset(email: string) {
    try {
      await api.post("/api/auth/password/reset-request", { email });
      navigate("/reset-password");
    } catch (error: any) {
      console.error(error);
      toast.error(error.response.data.message || "Erro ao solicitar redefinição.");
    }
  }

  return { requestPasswordReset };
}
