import { useState } from "react";
import { api } from "@/services/api";
import toast from "react-hot-toast";

export function useEnrollment() {
  const [loading, setLoading] = useState(false);

  async function enroll(courseId: string, lessonId: string) {
    setLoading(true);
    try {
      const response = await api.put(`/api/enrollments/${courseId}/current-lesson`, {
        lessonId: lessonId,
      });
      console.log(response.data);
      toast.success("Matrícula realizada com sucesso!");
    } catch (error) {
      console.error(error);
      toast.error("Erro ao realizar matrícula.");
    } finally {
      setLoading(false);
    }
  }

  return { enroll, loading };
}
