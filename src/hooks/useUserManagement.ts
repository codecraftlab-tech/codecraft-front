import { useState, useEffect } from 'react';

// Interfaces para a estrutura de dados da API
interface UserManagementData {
  latestRegisteredUsers: { id: string, email: string, name: string }[];
  inactiveFor30Days: { user: { name: string }, lastLogin: string }[];
  mostActive: { username: string, engagementRatePercent: number }[];
  numberOfUserTypes: {
    [key: string]: number;
  }[];
}

interface FetchedUser {
  nome: string;
  email: string;
}

interface FetchedActiveUser {
  nome: string;
  engajamento: number;
}

interface FetchedInactiveUser {
  nome: string;
  ultimoAcesso: string;
}

interface FetchedUserStats {
  estudantes: number;
  tutores: number;
  adms: number;
}

interface UserManagementHook {
  ultimosUsuarios: FetchedUser[];
  inativos: FetchedInactiveUser[];
  maisAtivos: FetchedActiveUser[];
  userStats: FetchedUserStats;
  loading: boolean;
  error: string | null;
}

export function useUserManagement(): UserManagementHook {
  const [ultimosUsuarios, setUltimosUsuarios] = useState<FetchedUser[]>([]);
  const [inativos, setInativos] = useState<FetchedInactiveUser[]>([]);
  const [maisAtivos, setMaisAtivos] = useState<FetchedActiveUser[]>([]);
  const [userStats, setUserStats] = useState<FetchedUserStats>({ estudantes: 0, tutores: 0, adms: 0 });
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
        const response = await fetch('https://www.api.codecraft.app.br/admin/dashboard/user-management', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const result: UserManagementData = await response.json();
        
        const userCounts = { estudantes: 0, tutores: 0, adms: 0 };
        result.numberOfUserTypes.forEach(userType => {
          if (userType.STUDENT !== undefined) {
            userCounts.estudantes = userType.STUDENT;
          }
          if (userType.ADMIN !== undefined) {
            userCounts.adms = userType.ADMIN;
          }
          if (userType.TUTOR !== undefined) {
            userCounts.tutores = userType.TUTOR;
          }
        });

        setUltimosUsuarios(result.latestRegisteredUsers.map(user => ({ nome: user.name, email: user.email })));
        setInativos(result.inactiveFor30Days.map(item => ({ nome: item.user.name, ultimoAcesso: item.lastLogin })));
        setMaisAtivos(result.mostActive.map(item => ({ nome: item.username || "Usuário Desconhecido", engajamento: item.engagementRatePercent })));
        setUserStats(userCounts);

      } catch (e: any) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return { ultimosUsuarios, inativos, maisAtivos, userStats, loading, error };
}