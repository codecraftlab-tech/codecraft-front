import { LoggedInUser } from "@/interfaces/LoggedInUser";
import { api } from "@/services/api";
import { useCallback, useState } from "react";
import toast from "react-hot-toast";

export function useLoggedInUserStorage() {
  const [loggedInUser, setLoggedInUser] = useState<LoggedInUser | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = useCallback(async () => {
    setLoading(true);
    try {
      const storedUser = localStorage.getItem("loggedInUser");
      if (!storedUser) throw new Error("Usuário não encontrado");

      const parsedUser: LoggedInUser = JSON.parse(storedUser);
      const token = parsedUser?.token;

      if (!token) throw new Error("Token inválido");

      const response = await api.get("/api/get-user/me");
      const updatedUser = { token, user: response.data };

      setLoggedInUser(updatedUser);
      localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));
    } catch (error) {
      console.error(error);
      toast.error("Erro ao buscar usuário");
      setLoggedInUser(null);
      localStorage.removeItem("loggedInUser");
    } finally {
      setLoading(false);
    }
  }, []);

  return { loggedInUser, setLoggedInUser, fetchUser, loading };
}
