import { useState, useEffect, useCallback } from "react";
import { api } from "@/services/api";

export interface ForumComment {
  id: string;
  authorName: string;
  authorImage?: string;
  content: string;
  publishDate: string;
}

interface ApiCommentInfoResponse {
  username: string;
  image: string;
  comment: {
    id: string;
    userId: string;
    topicId: string;
    content: string;
    likes: number;
    deslikes: number;
    publishDate: string;
  };
}


export function useComment(topicId?: string) {
  const [comments, setComments] = useState<ForumComment[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchComments = useCallback(async () => {
    if (!topicId) {
      setComments([]);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const response = await api.get<ApiCommentInfoResponse[]>("/api/forum/comment/info", {
        params: { topicId }
      });

      const formattedComments = response.data.map(item => ({
        id: item.comment.id,
        authorName: item.username,
        authorImage: item.image,
        content: item.comment.content,
        publishDate: item.comment.publishDate,
      }));

      setComments(formattedComments); 

    } catch (err: any) {
      setError("Não foi possível carregar os comentários.");
    } finally {
      setLoading(false);
    }
  }, [topicId]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  const createComment = async (content: string) => {
    if (!topicId) {
      throw new Error("ID do tópico é necessário para criar um comentário.");
    }
    try {
      await api.post("/api/forum/comment", {
        topicId,
        content,
      });
      await fetchComments();
    } catch (err: any) {
      console.error("Erro ao criar comentário:", err);
      throw new Error(err.response?.data?.message || "Não foi possível enviar o comentário.");
    }
  };

  return { comments, loading, error, createComment, refetchComments: fetchComments };
}