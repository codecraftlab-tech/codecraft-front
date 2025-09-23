import { useState, useEffect } from "react";
import { api } from "@/services/api";
import toast from "react-hot-toast";
import { Enrollment } from "@/interfaces/Enrollment";

export function useEnrollment() {
  const [loading, setLoading] = useState(false);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);

  async function fetchEnrollments() {
    setLoading(true);
    try {
      const response = await api.get("/api/enrollments/all");
      setEnrollments(response.data.enrollments || []);
    } catch (error) {
      console.error(error);
      toast.error("Erro ao carregar matrículas.");
    } finally {
      setLoading(false);
    }
  }

  async function enrollInCourse(courseId: string) {
    if (enrollments.some((e) => e.courseId === courseId)) {
      toast.error("Você já está matriculado neste curso.");
      return null;
    }

    setLoading(true);
    try {
      const response = await api.post(`/api/enrollments/course`, null, {
        params: { courseId },
      });
      toast.success("Matrícula no curso realizada com sucesso!");
      setEnrollments((prev) => [...prev, response.data]);
      return response.data;
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data || "Erro ao realizar matrícula.");
      throw error;
    } finally {
      setLoading(false);
    }
  }

  async function enrollInTrail(trailId: string) {
    setLoading(true);
    try {
      const response = await api.post(`/api/enrollments/trail`, null, {
        params: { trailId },
      });
      toast.success("Matrícula na trilha realizada com sucesso!");
      return response.data;
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data || "Erro ao realizar matrícula na trilha.");
      throw error;
    } finally {
      setLoading(false);
    }
  }

  async function updateToNextLesson(courseId: string) {
    setLoading(true);
    try {
      const response = await api.patch(`/api/enrollments/update-to-next-lesson`, null, {
        params: { courseId },
      });
      toast.success("Avanço para a próxima lição registrado!");
      setEnrollments((prev) => prev.map((enrollment) => (enrollment.courseId === courseId ? { ...enrollment, ...response.data.enrollment } : enrollment)));
      return response.data.enrollment;
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data || "Erro ao atualizar progresso da lição.");
      throw error;
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchEnrollments();
  }, []);

  return { enrollments, loading, fetchEnrollments, enrollInCourse, enrollInTrail, updateToNextLesson };
}
