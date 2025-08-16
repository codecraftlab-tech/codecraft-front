import { useState, useEffect } from "react";
import { api } from "@/services/api";
import { ForumTopic } from "@/pages/Forum/Forum";

export function useTopics(courseId?: string) {
  const [topics, setTopics] = useState<ForumTopic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTopics = async () => {
      if (!courseId) {
        setTopics([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const response = await api.get("/forum/topic", {
          params: {
            courseId,
          },
        });
        setTopics(response.data);
      } catch (err) {
        setError("Não foi possível carregar os tópicos do fórum.");
        console.error("Erro ao buscar a API de tópicos:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTopics();
  }, [courseId]);

  return { topics, loading, error };
}
