import { createContext, useState, useEffect } from "react";
import { LoggedInUser } from "@/interfaces/LoggedInUser";
import { AuthContextType } from "@/interfaces/AuthContextType";
import { AuthProviderProps } from '@/interfaces/AuthProviderProps';

export const AuthContext = createContext<AuthContextType>({
  loggedInUser: null,
  setLoggedInUser: () => {},
});

export function AuthContextComponent({ children }: AuthProviderProps) {
  const [loggedInUser, setLoggedInUser] = useState<LoggedInUser | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("loggedInUser");

    try {
      const parsedUser: LoggedInUser = JSON.parse(storedUser || '""');
      
      if (parsedUser?.token) {
        setLoggedInUser(parsedUser);
      }
    } catch {
      setLoggedInUser(null);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ loggedInUser, setLoggedInUser }}>
      {children}
    </AuthContext.Provider>
  );
}
