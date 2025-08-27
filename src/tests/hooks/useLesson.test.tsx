import { renderHook, act, waitFor } from "@testing-library/react";
import { describe, it, vi, beforeEach, expect } from "vitest";
import { useLesson } from "@/hooks/useLesson";
import { api } from "@/services/api";
import toast from "react-hot-toast";

vi.mock("@/services/api");
vi.mock("react-hot-toast");

describe("useLesson hook", () => {
  const mockLesson = {
    id: "lesson1",
    title: "Lição Teste",
    content: "Conteúdo da lição",
    duration: 30,
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("deve buscar lição e setar lesson corretamente", async () => {
    (api.get as any).mockResolvedValue({ data: mockLesson });

    const { result } = renderHook(() => useLesson("lesson1"));

    expect(result.current.loading).toBe(true);

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.lesson).toEqual(mockLesson);
    expect(result.current.error).toBeNull();
  });

  it("deve setar error e chamar toast.error em caso de falha", async () => {
    (api.get as any).mockRejectedValue(new Error("Falha"));

    const { result } = renderHook(() => useLesson("lesson1"));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.lesson).toBeNull();
    expect(result.current.error).toBe("Erro ao carregar lição");
    expect(toast.error).toHaveBeenCalledWith("Erro ao carregar lição");
  });

  it("deve permitir chamar fetchLesson manualmente", async () => {
    (api.get as any).mockResolvedValue({ data: mockLesson });

    const { result } = renderHook(() => useLesson("lesson1"));

    await waitFor(() => expect(result.current.loading).toBe(false));

    act(() => {
      result.current.fetchLesson();
    });

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.lesson).toEqual(mockLesson);
    expect(result.current.error).toBeNull();
  });
});
