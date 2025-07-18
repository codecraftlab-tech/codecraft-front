import { useState, useEffect } from "react";
import { User } from "@/interfaces/User";
import { api } from "@/services/api";
import { AuthContext } from "@/contexts/AuthContext";
import { useContext } from "react";
import toast from "react-hot-toast";

export function useUser() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const { setLoggedInUser } = useContext(AuthContext);

  async function fetchUser() {
    try {
      const stored = localStorage.getItem("loggedInUser");
      if (!stored) throw new Error("Token não encontrado.");

      const parsed = JSON.parse(stored);
      const token = parsed?.token;

      if (!token) throw new Error("Token inválido.");

      const response = await api.get<User>("/api/get-user/me");
      const updatedUserData = {
        token,
        user: response.data,
      };

      setUser(response.data);
      setLoggedInUser(updatedUserData);
      localStorage.setItem("loggedInUser", JSON.stringify({ token, user: response.data }));
      setLoading(false);
    } catch (error: any) {
      console.error(error);
      toast.error("Erro ao buscar usuário");
    }
  }

  async function updateUser(data: Partial<User>) {
    setLoading(true);
    setError(null);

    const payload: any = { ...data };

    if (data.cpf) {
      payload.cpf = data.cpf.replace(/\D/g, "");
    }

    if (data.birthDate) {
      payload.birthDate = new Date(data.birthDate).toISOString();
    }

    console.log("Atualizando usuário com payload:", payload);
    try {
      const response = await api.patch<User>("/api/update/data", payload);
      setUser(response.data);
      toast.success("Usuário atualizado com sucesso!");
      return response.data;
    } catch (err: any) {
      console.error(err);
      toast.error(err.response?.data || "Erro ao atualizar usuário");
      throw err;
    } finally {
      setLoading(false);
    }
  }

  async function updateProfilePicture(file: File) {
    const formData = new FormData();
    formData.append("image", file);

    try {
      setLoading(true);
      const response = await api.post("/api/update/profile-picture", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Foto de perfil atualizada com sucesso!");
      await fetchUser();
      return response.data;
    } catch (err: any) {
      console.error(err);
      toast.error(err.response?.data?.message || "Erro ao atualizar foto de perfil");
      throw err;
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUser();
  }, []);

  return { user, setUser, loading, setLoading, error, fetchUser, updateUser, updateProfilePicture };
}
