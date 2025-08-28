import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { api } from "@/services/api";
import { Course } from "@/interfaces/Course";

export function useCourse(courseId: string) {
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  async function fetchCourse() {
    setLoading(true);
    setError(null);

    try {
      const response = await api.get<Course>(`/api/courses/${courseId}`);
      setCourse(response.data);
    } catch (err: any) {
      console.error(err);
      setError("Erro ao carregar curso");
      toast.error("Erro ao carregar curso");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (courseId) {
      fetchCourse();
    }
  }, [courseId]);

  return { course, loading, error, fetchCourse };
}
