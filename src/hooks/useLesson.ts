import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { api } from "@/services/api";
import { Lesson } from "@/interfaces/Lesson";

export function useLesson(lessonId: string) {
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  async function fetchLesson() {
    setLoading(true);
    setError(null);

    try {
      const response = await api.get<Lesson>(`/api/lessons/${lessonId}`);
      setLesson(response.data);
    } catch (err: any) {
      console.error(err);
      setError("Erro ao carregar lição");
      toast.error("Erro ao carregar lição");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (lessonId) {
      fetchLesson();
    }
  }, [lessonId]);

  return { lesson, loading, error, fetchLesson };
}
