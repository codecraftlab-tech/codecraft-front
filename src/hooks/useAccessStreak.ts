import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { api } from "@/services/api";

export function useAccessStreak() {
  const [streakCount, setStreakCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function fetchStreak() {
    setLoading(true);
    setError(null);

    try {
      const response = await api.get<number>("/api/access/streak");
      setStreakCount(response.data);
    } catch (err) {
      console.error(err);
      const errorMessage = "Erro ao carregar o streak de acesso";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchStreak();
  }, []);

  return { streakCount, loading, error };
}
