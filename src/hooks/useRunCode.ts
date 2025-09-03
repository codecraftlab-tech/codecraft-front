import { useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/services/api";

interface RunCodeResponse {
  isCorrect: boolean;
  terminalOutput: string;
  tip: string;
}

export function useRunCode() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RunCodeResponse | null>(null);

  const runCode = async (questionId: string, questionStatement: string, answer: string) => {
    setLoading(true);
    try {
      const response = await api.post<RunCodeResponse>("/api/open_answer", {
        questionId,
        questionStatement,
        answer,
      });

      setResult(response.data);
      return response.data;
    } catch (error: any) {
      console.error(error);
      toast.error(`Erro ao executar o código: ${error.message || "Tente novamente."}`);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { runCode, result, loading };
}
