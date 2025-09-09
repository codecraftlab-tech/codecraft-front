import { renderHook } from "@testing-library/react";
import { waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { useLevelingQuestions } from "@/hooks/useLevelingQuestions";
import { api } from "@/services/api";
import toast from "react-hot-toast";

vi.mock("@/services/api");

vi.mock("react-hot-toast", () => ({
  default: {
    error: vi.fn(),
  },
}));

describe("useLevelingQuestions", () => {
  const mockCourseId = "1234";
  const mockLevel = 2;

  const mockQuestion = {
    id: "q1",
    statament: "Qual a capital da França?",
    alternatives: [
      { id: "a1", text: "Paris", isCorrect: true },
      { id: "a2", text: "Londres", isCorrect: false },
    ],
  };

  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("deve buscar uma questão e atualizar o estado corretamente", async () => {
    (api.get as any).mockResolvedValue({ data: mockQuestion });

    const { result } = renderHook(() => useLevelingQuestions(mockCourseId, mockLevel));

    expect(result.current.loading).toBe(true);
    expect(result.current.question).toBeNull();
    expect(result.current.error).toBeNull();

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.question).toEqual(mockQuestion);
    expect(result.current.error).toBeNull();
    expect(api.get).toHaveBeenCalledWith("/api/leveling-question/level", {
      params: { courseId: mockCourseId, level: mockLevel },
    });
  });

  it("deve tratar erro da API e chamar toast.error", async () => {
    (api.get as any).mockRejectedValue(new Error("Erro de teste"));

    const { result } = renderHook(() => useLevelingQuestions(mockCourseId, mockLevel));

    expect(result.current.loading).toBe(true);
    expect(result.current.question).toBeNull();
    expect(result.current.error).toBeNull();

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.error).toBe("Erro ao carregar questão");
    expect(result.current.question).toBeNull();
    expect(toast.error).toHaveBeenCalledWith("Erro ao carregar questão");
  });

  it("deve permitir chamar fetchQuestion manualmente", async () => {
    (api.get as any).mockResolvedValue({ data: mockQuestion });

    const { result } = renderHook(() => useLevelingQuestions(mockCourseId, mockLevel));

    result.current.fetchQuestion();

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.question).toEqual(mockQuestion);
    expect(api.get).toHaveBeenCalledTimes(2);
  });
});
