import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, Mock } from "vitest";
import { useCompleteLesson } from "@/hooks/useCompleteLesson";
import { api } from "@/services/api";
import toast from "react-hot-toast";

vi.mock("@/services/api");
vi.mock("react-hot-toast");

describe("useCompleteLesson", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("deve iniciar com o estado correto", () => {
    const { result } = renderHook(() => useCompleteLesson());

    expect(result.current.isCompleting).toBe(false);
    expect(result.current.error).toBeNull();
    expect(typeof result.current.completeLesson).toBe("function");
  });

  it("deve chamar api.post e toast.success em caso de sucesso", async () => {
    const mockSuccessMessage = "Progresso salvo!";
    (api.post as Mock).mockResolvedValue({ data: mockSuccessMessage });
    const { result } = renderHook(() => useCompleteLesson());

    await act(async () => {
      await result.current.completeLesson({ courseId: "c1", lessonId: "l1" });
    });

    expect(api.post).toHaveBeenCalledWith("/api/lessons/complete", null, {
      params: { courseId: "c1", lessonId: "l1" },
    });
    expect(toast.success).toHaveBeenCalledWith(mockSuccessMessage);
    expect(result.current.isCompleting).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it("deve definir o erro e chamar toast.error em caso de falha", async () => {
    (api.post as Mock).mockRejectedValue(new Error("API Error"));
    const { result } = renderHook(() => useCompleteLesson());

    await act(async () => {
      await result.current.completeLesson({ courseId: "c1", lessonId: "l1" });
    });

    expect(api.post).toHaveBeenCalledWith("/api/lessons/complete", null, {
      params: { courseId: "c1", lessonId: "l1" },
    });
    expect(toast.error).toHaveBeenCalledWith("Não foi possível salvar seu progresso.");
    expect(result.current.isCompleting).toBe(false);
    expect(result.current.error).toBe("Não foi possível salvar seu progresso.");
  });

  it("deve definir isCompleting como true durante a execução da chamada", async () => {
    const promise = new Promise(() => {});
    (api.post as Mock).mockReturnValue(promise);
    const { result } = renderHook(() => useCompleteLesson());

    act(() => {
      result.current.completeLesson({ courseId: "c1", lessonId: "l1" });
    });

    expect(result.current.isCompleting).toBe(true);
  });
});
