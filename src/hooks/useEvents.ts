import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { api } from "@/services/api";
import { EventAPI } from "@/interfaces/EventAPI";

export function useEvents() {
  const [events, setEvents] = useState<EventAPI[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function fetchEvents() {
    setLoading(true);
    setError(null);

    try {
      const response = await api.get<EventAPI[]>("/api/events");
      setEvents(response.data);
    } catch (err) {
      console.error(err);
      setError("Erro ao carregar eventos");
      toast.error("Erro ao carregar eventos");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchEvents();
  }, []);

  return { events, loading, error };
}
