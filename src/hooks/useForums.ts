import { useState, useEffect } from "react";

export interface Forum {
  courseId: string;
  courseName: string;
  activityTopicsQuantity: number;
  lastActivityUserPhoto?: string;
  lastActivityUserName?: string;
  lastActivityDate?: string;
}

export function useForums() {
  const [forums, setForums] = useState<Forum[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  
  useEffect(() => {
    const fetchForums = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch("https://www.api.codecraft.app.br/api/forum/all");
        if (!response.ok) throw new Error(`Erro ao carregar fóruns: ${response.statusText}`);
        const data: Forum[] = await response.json();
        setForums(data);
      } catch (err: any) {
        setError(err.message || "Erro desconhecido");
      } finally {
        setLoading(false);
      }
    };

    fetchForums();
  }, []);

  return { forums, loading, error };
}
