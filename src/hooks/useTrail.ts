import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { api } from "@/services/api";
import { Trail } from "@/interfaces/Trail";

export function useTrail(trailId: string) {
  const [trail, setTrail] = useState<Trail | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  async function fetchTrail() {
    if (!trailId) return;

    setLoading(true);
    setError(null);

    try {
      const response = await api.get<Trail>(`/api/trails/${trailId}`);
      setTrail(response.data);
    } catch (err: any) {
      console.error(err);
      setError("Erro ao carregar a trilha");
      toast.error("Erro ao carregar a trilha");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTrail();
  }, [trailId]);

  return { trail, loading, error, fetchTrail };
}
