import { useState, useEffect, useCallback } from "react";
import { api } from "@/services/api";

export interface ForumTopic {
  id: string;
  userId: string;
  courseId: string;
  title: string;
  comment: string;
  likes: number;
  deslikes: number;
  publishDate: string;
  author?: string;
  authorImage?: string;
  authorDate?: string;
  lastUser?: string;
  lastUserImage?: string;
  lastDate?: string;
  comments?: number;
  likedByUser?: boolean; 
}

export interface User {
    id: string;
}

interface TopicInfoResponse {
  name: string;
  image: string;
  commentQuantity: number;
  avaliation: 'LIKE' | 'DISLIKE' | 'WITHOUT'; 
  topic: ForumTopic;
  nameOfLastUserComment?: string; 
  imageOfLastUserComment?: string; 
  lastTopicCommentDate?: string; 
}

export function useTopics(courseId?: string) {
  const [topics, setTopics] = useState<ForumTopic[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAllTopicData = useCallback(async () => {
    if (!courseId) {
      setTopics([]);
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      setError(null);
      const response = await api.get<TopicInfoResponse[]>("/api/forum/topic/info", { params: { courseId } });
      
      const formattedTopics = response.data.map(info => ({
        ...info.topic,
        likedByUser: info.avaliation === 'LIKE', 
        author: info.name,
        authorImage: info.image,
        comments: info.commentQuantity,
        authorDate: new Date(info.topic.publishDate).toLocaleDateString('pt-BR'),
        lastUser: info.nameOfLastUserComment || info.name,
        lastUserImage: info.imageOfLastUserComment || info.image,
        lastDate: info.lastTopicCommentDate ? new Date(info.lastTopicCommentDate).toLocaleDateString('pt-BR') : new Date(info.topic.publishDate).toLocaleDateString('pt-BR'),
      }));
      
      setTopics(formattedTopics);
    } catch (err: any) {
      setError(err.response?.data?.message || "Não foi possível carregar os tópicos do fórum.");
    } finally {
      setLoading(false);
    }
  }, [courseId]);

  useEffect(() => {
    fetchAllTopicData();
  }, [fetchAllTopicData]);

  const createTopic = async (data: { title: string; comment: string; courseId: string }, loggedInUser: User | null) => {
    if (!loggedInUser) throw new Error("Usuário não está logado para criar um tópico.");
    try {
      await api.post<ForumTopic>("/api/forum/topic", data);
      await fetchAllTopicData();
    } catch (err: any) {
      console.error("Erro ao criar o tópico:", err);
      throw new Error(err.response?.data?.message || "Não foi possível criar o tópico.");
    }
  };

  const toggleLike = async (topicId: string) => {
    const originalTopics = [...topics];

    setTopics(prevTopics =>
      prevTopics.map(topic => {
        if (topic.id === topicId) {
          const wasLiked = topic.likedByUser;
          return {
            ...topic,
            likedByUser: !wasLiked,
            likes: wasLiked ? topic.likes - 1 : topic.likes + 1,
          };
        }
        return topic;
      })
    );

    try {
      await api.patch('/api/forum/topic/like', null, { params: { topicId } });
      await fetchAllTopicData(); 
    } catch (error) {
      console.error("Falha ao processar o like:", error);
      alert("Não foi possível registrar seu like. Tente novamente.");
      setTopics(originalTopics);
    }
  };

  return { topics, loading, error, createTopic, toggleLike, refetchTopics: fetchAllTopicData }; 
}