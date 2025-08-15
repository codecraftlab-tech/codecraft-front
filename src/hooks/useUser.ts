import { useContext, useState } from "react";
import { User } from "@/interfaces/User";
import { api } from "@/services/api";
import { AuthContext } from "@/contexts/AuthContext";
import toast from "react-hot-toast";

export function useUser() {
  const { loggedInUser, setLoggedInUser, fetchUser } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const user = loggedInUser?.user ?? null;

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

    try {
      const response = await api.patch<User>("/api/update/data", payload);

      if (loggedInUser) {
        const updatedLoggedInUser = { token: loggedInUser.token, user: response.data };
        setLoggedInUser(updatedLoggedInUser);
        localStorage.setItem("loggedInUser", JSON.stringify(updatedLoggedInUser));
      }

      toast.success("Usuário atualizado com sucesso!");
      return response.data;
    } catch (err: any) {
      setError(err.response?.data || "Erro ao atualizar usuário");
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
      await api.post("/api/update/profile-picture", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Foto de perfil atualizada com sucesso!");
      await fetchUser();
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Erro ao atualizar foto de perfil");
      throw err;
    } finally {
      setLoading(false);
    }
  }

  return { user, loading, error, updateUser, updateProfilePicture };
}
