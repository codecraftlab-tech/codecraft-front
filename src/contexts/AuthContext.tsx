import { createContext, useState, useEffect } from "react";
import { LoggedInUser } from "@/interfaces/LoggedInUser";
import { AuthContextType } from "@/interfaces/AuthContextType";
import { AuthProviderProps } from "@/interfaces/AuthProviderProps";

export const AuthContext = createContext<AuthContextType>({
  loggedInUser: null,
  setLoggedInUser: () => {
    throw new Error("setLoggedInUser deve ser usado dentro de um AuthContextProvider");
  },
});

export function AuthContextComponent({ children }: AuthProviderProps) {
  const [loggedInUser, setLoggedInUser] = useState<LoggedInUser | null>(null);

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
  }, []);

  return (
    <AuthContext.Provider value={{ loggedInUser, setLoggedInUser }}>
      {children}
    </AuthContext.Provider>
  );
}
