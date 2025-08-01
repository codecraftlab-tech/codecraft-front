import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { api } from "@/services/api";

export function useResetPassword() {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  async function resetPassword(newPassword: string, confirmPassword: string) {
    setIsLoading(true);
    const urlToken = searchParams.get("token");

    try {
      if (urlToken) {
        await api.post("/api/auth/password/reset", {
          token: urlToken,
          newPassword,
        });
        toast.success("Senha redefinida com sucesso!");
        navigate("/login");
      } else {
        await api.patch("/api/update/password", {
          newPassword,
          newPasswordConfirmation: confirmPassword,
        });
        toast.success("Senha atualizada com sucesso!");
        navigate("/profile");
      }
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.message || "Erro ao redefinir senha");
    } finally {
      setIsLoading(false);
    }
  }

  return { resetPassword, isLoading };
}
