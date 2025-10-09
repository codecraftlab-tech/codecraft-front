import { useState, useEffect } from "react";
import toast from "react-hot-toast";

export function useMarkdownContent(url: string | null) {
  const [content, setContent] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchContent = async () => {
      if (!url) {
        setContent("");
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error("Falha ao buscar o conteúdo.");
        }
        const text = await response.text();
        setContent(text);
      } catch (err: any) {
        console.error(err);
        const errorMessage = "Não foi possível carregar o conteúdo da lição.";
        setError(errorMessage);
        toast.error(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, [url]);

  return { content, loading, error };
}
