import { useContext, useState } from "react";
import { api } from "@/services/api";
import { AuthContext } from "@/contexts/AuthContext";
import { CodeAuth } from "@/interfaces/CodeAuth";
import { LoggedInUser } from "@/interfaces/LoggedInUser";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export function useAuthCode() {
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const { setLoggedInUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const verifyCode = async (data: CodeAuth, origin: string | null) => {
    try {
      setIsButtonDisabled(true);
      setCountdown(30);

      const response = await api.post<LoggedInUser>("/api/auth/verify-code", {
        code: data.code,
        isTrusted: data.isTrusted ?? false,
      });

      if (!response.data?.token) {
        throw new Error("Token ausente.");
      }

      setLoggedInUser(response.data);
      localStorage.setItem("loggedInUser", JSON.stringify(response.data));

      if (response.data.trustedToken) {
        localStorage.setItem("trustedToken", response.data.trustedToken);
      }

      if (origin === "signup") {
        navigate("/profile");
      } else if (origin === "login") {
        navigate("/dashboard");
      } else {
        navigate("/");
      }
    } catch (error) {
      console.error(error);
      toast.error("Código inválido ou erro na autenticação.");
      setIsButtonDisabled(false);
      setCountdown(0);
    }
  };

  return {
    verifyCode,
    isButtonDisabled,
    countdown,
    setCountdown: (value: number) => setCountdown(value),
    setIsButtonDisabled: (value: boolean) => setIsButtonDisabled(value),
  };
}
