import { useState } from "react";

export interface CreateTutorData {
  name: string;
  birthDate: string;
  email: string;
  city: string;
  state: string;
  country?: string;
  phoneNumber?: string;
  activityAreas?: string[];
  workExperience?: string;
  teachingExperience?: string;
  linkedInUrl?: string;
  gitHubUrl?: string;
  knownLanguages?: string[];
  weeklyAvailability: string;
  nameForPayment?: string;
  paymentAddress?: string;
  profilePhoto?: File;
  curriculum?: File;
}

export function useCreateTutor() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function createTutorWithFiles(data: FormData) {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/tutor/forms`, {
        method: "POST",
        body: data,
      });

      if (!response.ok) {
        const errText = await response.json();
        throw new Error(JSON.stringify(errText));
      }

      return await response.json();
    } catch (err: any) {
      setError(err.message || "Erro desconhecido");
      throw err;
    } finally {
      setLoading(false);
    }
  }

  return { createTutorWithFiles, loading, error };
}
