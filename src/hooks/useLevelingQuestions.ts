import { useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import { api } from "@/services/api";
import { LevelingQuestion } from "@/interfaces/LevelingQuestion";

export function useLevelingQuestions(courseId: string, level: number) {
  const [question, setQuestion] = useState<LevelingQuestion | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchQuestion = useCallback(async () => {
    if (!courseId || level == null) return;

    setLoading(true);
    setError(null);

    try {
      const response = await api.get(`/api/leveling-question/level`, {
        params: { courseId, level },
      });
      setQuestion(response.data ?? null);
    } catch (err: any) {
      console.error(err);
      setError("Erro ao carregar questão");
      toast.error("Erro ao carregar questão");
    } finally {
      setLoading(false);
    }
  }, [courseId, level]);

  useEffect(() => {
    fetchQuestion();
  }, [fetchQuestion]);

  return { question, loading, error, fetchQuestion };
}
