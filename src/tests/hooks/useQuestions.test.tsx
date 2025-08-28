import { renderHook, waitFor } from "@testing-library/react";
import { describe, it, vi, beforeEach, expect, Mock } from "vitest";
import { useQuestions } from "@/hooks/useQuestions";
import { api } from "@/services/api";
import toast from "react-hot-toast";
import { Question } from "@/interfaces/Question";

vi.mock("@/services/api");
vi.mock("react-hot-toast");

describe("useQuestions hook", () => {
  const mockQuestions: Question[] = [
    {
      id: "q1",
      statement: "Enunciado 1",
      status: true,
      questionType: "multiple-choice",
      level: "easy",
      answersPage: {
        content: [
          { id: "a1", content: "Resposta 1", isCorrect: true },
          { id: "a2", content: "Resposta 2", isCorrect: false },
        ],
      },
    },
    {
      id: "q2",
      statement: "Enunciado 2",
      status: true,
      questionType: "multiple-choice",
      level: "medium",
      answersPage: {
        content: [
          { id: "a3", content: "Resposta 1", isCorrect: false },
          { id: "a4", content: "Resposta 2", isCorrect: true },
        ],
      },
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("deve buscar questões e setar questions corretamente", async () => {
    (api.get as Mock).mockImplementation((url: string) => {
      if (url.includes("q1")) return Promise.resolve({ data: mockQuestions[0] });
      if (url.includes("q2")) return Promise.resolve({ data: mockQuestions[1] });
      return Promise.reject(new Error("Not found"));
    });

    const { result } = renderHook(() => useQuestions(["q1", "q2"]));

    await waitFor(() => expect(result.current.questions.length).toBe(2));

    expect(result.current.questions).toEqual(mockQuestions);
    expect(result.current.error).toBeNull();
    expect(result.current.loading).toBe(false);
  });

  it("deve setar error e chamar toast.error em caso de falha", async () => {
    (api.get as Mock).mockRejectedValue(new Error("Falha"));

    const { result } = renderHook(() => useQuestions(["q1", "q2"]));

    await waitFor(() => {
      expect(result.current.error).toBe("Erro ao carregar questões");
    });

    expect(result.current.questions).toEqual([]);
    expect(toast.error).toHaveBeenCalledWith("Erro ao carregar questões");
    expect(result.current.loading).toBe(false);
  });

  it("não deve buscar nada se questionIds estiver vazio", async () => {
    const { result } = renderHook(() => useQuestions([]));

    expect(result.current.loading).toBe(false);
    expect(result.current.questions).toEqual([]);
    expect(result.current.error).toBeNull();
    expect(api.get).not.toHaveBeenCalled();
  });
});
