import { createContext, useState, useEffect } from "react";
import { LoggedInUser } from "@/interfaces/LoggedInUser";
import { AuthContextType } from "@/interfaces/AuthContextType";
import { AuthProviderProps } from "@/interfaces/AuthProviderProps";

export const AuthContext = createContext<AuthContextType>({
  loggedInUser: null,
  setLoggedInUser: () => {
    throw new Error("setLoggedInUser deve ser usado dentro de um AuthContextProvider");
  },
  loading: true,
});

export function AuthContextComponent({ children }: AuthProviderProps) {
  const [loggedInUser, setLoggedInUser] = useState<LoggedInUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("loggedInUser");

    if (storedUser) {
      try {
        const parsedUser: LoggedInUser = JSON.parse(storedUser);

        if (parsedUser?.token) {
          setLoggedInUser(parsedUser);
        }
      } catch {
        console.warn("Erro ao fazer parse do usuário armazenado.");
        setLoggedInUser(null);
      }
    }
    setLoading(false);
  }, []);

  return <AuthContext.Provider value={{ loggedInUser, setLoggedInUser, loading }}>{children}</AuthContext.Provider>;
}
