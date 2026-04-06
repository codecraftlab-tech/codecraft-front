import { useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "@/contexts/AuthContext";
import { api } from "@/services/api";

export function OAuthSuccess() {
  const navigate = useNavigate();
  const { setLoggedInUser } = useContext(AuthContext);

  useEffect(() => {
    async function handleOAuth() {
      const params = new URLSearchParams(window.location.search);
      const token = params.get("token");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const response = await api.get("/api/get-user/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const user = {
          token,
          user: response.data,
        };

        localStorage.setItem("loggedInUser", JSON.stringify(user));
        setLoggedInUser(user);

        navigate("/dashboard");
      } catch (error) {
        console.error(error);
        navigate("/login");
      }
    }

    handleOAuth();
  }, []);

  return <p>Entrando com Google/GitHub...</p>;
}