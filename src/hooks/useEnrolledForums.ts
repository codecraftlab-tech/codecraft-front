import { useState, useEffect } from "react";
import { api } from "@/services/api";
import toast from "react-hot-toast";

export interface EnrolledForum {
  courseId: string;
  courseName: string;
  activityTopicsQuantity: number;
  lastActivityDate?: string;
  lastActivityUserName?: string; 
  lastActivityUserPhoto?: string; 
  participantCount?: number; 
}

export function useEnrolledForums() {
  const [forums, setForums] = useState<EnrolledForum[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function fetchEnrolledForums() {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get("/api/forum/all/enrolled"); 

      if (Array.isArray(response.data)) {
        const mappedForums: EnrolledForum[] = response.data.map((enrollment: any) => ({
          courseId: enrollment.courseId,
          courseName: enrollment.courseName,
          activityTopicsQuantity: enrollment.activityTopicsQuantity || 0,
          lastActivityDate: enrollment.lastActivityDate || null,
          lastActivityUserName: enrollment.lastActivityUserName || undefined,
          lastActivityUserPhoto: enrollment.lastActivityUserPhoto || undefined,
          participantCount: enrollment.participantCount || 0, 
        }));

        setForums(mappedForums);
      } else {
        setForums([]);
      }
    } catch (err) {
      console.error("Erro ao carregar fóruns matriculados:", err);
      setError("Não foi possível carregar os fóruns.");
      toast.error("Erro ao carregar fóruns matriculados.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchEnrolledForums();
  }, []);

  return { forums, loading, error, fetchEnrolledForums };
}