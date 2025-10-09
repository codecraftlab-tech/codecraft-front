import { useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/services/api";

interface CompleteLessonParams {
  courseId: string;
  lessonId: string;
}

export function useCompleteLesson() {
  const [isCompleting, setIsCompleting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const completeLesson = async ({ courseId, lessonId }: CompleteLessonParams) => {
    setIsCompleting(true);
    setError(null);

    try {
      const response = await api.post("/api/lessons/complete", null, {
        params: { courseId, lessonId },
      });
      toast.success(response.data);
    } catch (err: any) {
      console.error("Erro ao completar a lição:", err);
      const errorMessage = "Não foi possível salvar seu progresso.";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsCompleting(false);
    }
  };

  return { completeLesson, isCompleting, error };
}
