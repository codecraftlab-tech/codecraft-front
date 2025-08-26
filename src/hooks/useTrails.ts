import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { api } from "@/services/api";
import { Trail } from "@/interfaces/Trail";

interface TrailsResponse {
  content: Trail[];
  pageNumber: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
}

export function useTrails() {
  const [trails, setTrails] = useState<Trail[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  async function fetchTrails() {
    setLoading(true);
    setError(null);

    try {
      const response = await api.get<TrailsResponse>("/api/trails/");
      setTrails(response.data.content);
    } catch (err: any) {
      console.error(err);
      setError("Erro ao carregar trilhas");
      toast.error("Erro ao carregar trilhas");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTrails();
  }, []);

  return { trails, loading, error, fetchTrails };
}
