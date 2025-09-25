import { useState, useEffect } from "react";
import { api } from "@/services/api";
import { Course } from "@/interfaces/Course";
import toast from 'react-hot-toast';

export function useCourses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCourses() {
      try {
        setLoading(true);
        const response = await api.get<{ content: Course[] }>("/api/courses/");
        setCourses(response.data.content);
      } catch (err: any) {
        setError(err.response?.data?.message || "Erro ao carregar cursos");
        toast.error("Erro ao carregar cursos.");
      } finally {
        setLoading(false);
      }
    }

    fetchCourses();
  }, []);

  return { courses, loading, error };
}
