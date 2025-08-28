import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { api } from "@/services/api";
import { LoginFormData } from "@/interfaces/LoginFormData";
import { AuthContext } from "@/contexts/AuthContext";
import { User } from "@/interfaces/User";

export function useLogin() {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { loggedInUser, setLoggedInUser } = useContext(AuthContext);

  async function login(data: LoginFormData) {
    if (isLoading) return;
    setIsLoading(true);

    try {
      const trustedToken = localStorage.getItem("trustedToken");
      const payload = {
        ...data,
        ...(trustedToken ? { trustedToken } : {}),
      };

      const response = await api.post("/api/auth/login", payload);

      if (trustedToken && response.status === 200) {
        const newToken = response.data.token || response.data.response;
        const updatedUser = loggedInUser ? { ...loggedInUser, token: newToken } : { token: newToken, user: {} as User };
        setLoggedInUser(updatedUser);
        localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));
        navigate("/dashboard");
      } else {
        navigate("/verify-code?origin=login");
      }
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
