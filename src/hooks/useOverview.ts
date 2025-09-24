import { useState, useEffect } from 'react';

// Interfaces para o novo hook
interface OverviewData {
  registeredUsers: number;
  registeredTutors: number;
  access: number;
  activeTrails: number;
  newUsers: number;
}
interface OverviewHookResult {
  data: OverviewData | null;
  loading: boolean;
  error: string | null;
}

export function useOverview(year: number, month: number): OverviewHookResult {
  const [data, setData] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const loggedInUser = localStorage.getItem('loggedInUser');
      const token = loggedInUser ? JSON.parse(loggedInUser).token : null;
      
      if (!token) {
        setError('Token de autenticação não encontrado. Faça login novamente.');
        setLoading(false);
        return;
      }

      try {
        const url = `https://www.api.codecraft.app.br/admin/dashboard/overview?year=${year}&month=${month}`;
        const response = await fetch(url, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result: OverviewData = await response.json();
        setData(result);
      } catch (e: any) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [year, month]);

  return { data, loading, error };
}