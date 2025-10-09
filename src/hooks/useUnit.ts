import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { api } from "@/services/api";
import { Unit } from "@/interfaces/Unit";

export function useUnit(unitId: string) {
  const [unit, setUnit] = useState<Unit | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchUnit() {
      if (!unitId) {
        setUnit(null);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const initialResponse = await api.get<Unit>(`/api/unit/${unitId}`);
        const firstPageData = initialResponse.data;
        const lessonsPageInfo = firstPageData.lessonsPage;

        if (lessonsPageInfo && !lessonsPageInfo.last) {
          const pagePromises = [];
          for (let page = 1; page < lessonsPageInfo.totalPages; page++) {
            pagePromises.push(api.get<Unit>(`/api/unit/${unitId}`, { params: { page } }));
          }

          const subsequentResponses = await Promise.all(pagePromises);
          const remainingLessons = subsequentResponses.flatMap((res) => res.data.lessonsPage.content);
          const allLessons = [...lessonsPageInfo.content, ...remainingLessons];

          setUnit({
            ...firstPageData,
            lessonsPage: {
              ...lessonsPageInfo,
              content: allLessons,
            },
          });
        } else {
          setUnit(firstPageData);
        }
      } catch (err: any) {
        console.error(err);
        setError("Erro ao carregar unidade");
        toast.error("Erro ao carregar unidade");
      } finally {
        setLoading(false);
      }
    }

    fetchUnit();
  }, [unitId]);

  return { unit, loading, error };
}
