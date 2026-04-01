import { useState, useEffect } from 'react';

// Interfaces para a estrutura de dados da API
interface CourseStatusData {
  courseName: string;
  finishedCount: number;
  inProgressCount: number;
  finishedPercentage: number;
  startedCount: number;
}

interface CourseStatusHook {
  courses: CourseStatusData[];
  loading: boolean;
  error: string | null;
}

export function useCourseStatus(): CourseStatusHook {
  const [courses, setCourses] = useState<CourseStatusData[]>([]);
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
        const response = await fetch('https://www.api.codecraft.app.br/admin/dashboard/geral-course-status', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result: CourseStatusData[] = await response.json();
        setCourses(result);
      } catch (e: any) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return { courses, loading, error };
}