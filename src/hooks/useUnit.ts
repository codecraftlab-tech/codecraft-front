import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { api } from "@/services/api";
import { Unit } from "@/interfaces/Unit";

export function useUnit(unitId: string) {
  const [unit, setUnit] = useState<Unit | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  async function fetchUnit() {
    setLoading(true);
    setError(null);

    try {
      const response = await api.get<Unit>(`/api/unit/${unitId}`);
      setUnit(response.data);
    } catch (err: any) {
      console.error(err);
      setError("Erro ao carregar unidade");
      toast.error("Erro ao carregar unidade");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (unitId) {
      fetchUnit();
    }
  }, [unitId]);

  return { unit, loading, error, fetchUnit };
}
