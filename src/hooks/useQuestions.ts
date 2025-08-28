import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { api } from "@/services/api";
import { Question } from "@/interfaces/Question";

export function useQuestions(questionIds: string[]) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!questionIds || questionIds.length === 0) return;

    async function fetchAll() {
      setLoading(true);
      setError(null);

      try {
        const fetched: Question[] = [];
        for (const id of questionIds) {
          const res = await api.get<Question>(`/api/questions/${id}`);
          fetched.push(res.data);
        }
        setQuestions(fetched);
      } catch (err: any) {
        console.error(err);
        setError("Erro ao carregar questões");
        toast.error("Erro ao carregar questões");
      } finally {
        setLoading(false);
      }
    }

    fetchAll();
  }, [questionIds]);

  return { questions, loading, error };
}
