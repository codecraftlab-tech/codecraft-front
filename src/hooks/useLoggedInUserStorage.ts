import { LoggedInUser } from "@/interfaces/LoggedInUser";
import { api } from "@/services/api";
import { AxiosError } from "axios";
import { useCallback, useState } from "react";
import toast from "react-hot-toast";

export function useLoggedInUserStorage() {
  const [loggedInUser, setLoggedInUser] = useState<LoggedInUser | null>(() => {
    const stored = localStorage.getItem("loggedInUser");
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(false);

  const fetchUser = useCallback(async () => {
    if (!loggedInUser?.token) return;

    setLoading(true);
    try {
      const response = await api.get("/api/get-user/me");
      const updatedUser = { token: loggedInUser.token, user: response.data };

      setLoggedInUser(updatedUser);
      localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));
    } catch (error: any) {
      console.error(error);

      let status = "";
      if (error instanceof AxiosError && error.response) {
        status = ` (status ${error.response.status})`;
      }

      toast.error(`Erro ao buscar usuário${status}`);
      setLoggedInUser(null);
      localStorage.removeItem("loggedInUser");
    } finally {
      setLoading(false);
    }
  }, [loggedInUser?.token]);

  return { loggedInUser, setLoggedInUser, fetchUser, loading };
}
