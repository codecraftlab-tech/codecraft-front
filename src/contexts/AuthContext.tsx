import { createContext, useEffect } from "react";
import { AuthContextType } from "@/interfaces/AuthContextType";
import { AuthProviderProps } from "@/interfaces/AuthProviderProps";
import { useLoggedInUserStorage } from "@/hooks/useLoggedInUserStorage";

export const AuthContext = createContext<AuthContextType>({
  loggedInUser: null,
  setLoggedInUser: () => {
    throw new Error("setLoggedInUser deve ser usado dentro de um AuthContextProvider");
  },
  fetchUser: async () => {},
  loading: false,
});

export function AuthContextComponent({ children }: AuthProviderProps) {
  const { loggedInUser, setLoggedInUser, fetchUser, loading } = useLoggedInUserStorage();

  useEffect(() => {
    const storedUser = localStorage.getItem("loggedInUser");
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      setLoggedInUser(parsed);
      if (parsed.token) {
        fetchUser();
      }
    }
  }, [fetchUser, setLoggedInUser]);

  return <AuthContext.Provider value={{ loggedInUser, setLoggedInUser, fetchUser, loading }}>{children}</AuthContext.Provider>;
}
