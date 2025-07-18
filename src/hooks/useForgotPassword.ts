import { api } from "@/services/api";
import toast from "react-hot-toast";

export function useForgotPassword() {
  async function requestPasswordReset(email: string) {
    try {
      await api.post("/api/auth/password/reset-request", { email });
      toast.success("Instruções de redefinição de senha foram enviadas para o seu e-mail.");
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.message || "Erro ao solicitar redefinição.");
    }
  }

  return { requestPasswordReset };
}
