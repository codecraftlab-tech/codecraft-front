import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { api } from "@/services/api";
import { CourseProgress } from "@/interfaces/CourseProgress";

export function useAllCoursesProgress() {
  const [coursesProgress, setCoursesProgress] = useState<CourseProgress[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchAllProgress() {
      setLoading(true);
      setError(null);

      try {
        const response = await api.get<CourseProgress[]>("/api/courses/progress/all");
        setCoursesProgress(response.data);
      } catch (err: any) {
        console.error(err);
        setError("Erro ao carregar o progresso dos cursos");
        toast.error("Erro ao carregar o progresso dos cursos");
      } finally {
        setLoading(false);
      }
    }

    fetchAllProgress();
  }, []);

  return { coursesProgress, loading, error };
}
