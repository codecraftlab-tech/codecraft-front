import { renderHook, act, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { useRunCode } from "@/hooks/useRunCode";
import { api } from "@/services/api";
import toast from "react-hot-toast";

vi.mock("@/services/api");
vi.mock("react-hot-toast");

describe("useRunCode hook", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("deve inicializar com estado correto", () => {
    const { result } = renderHook(() => useRunCode());

    expect(result.current.loading).toBe(false);
    expect(result.current.result).toBeNull();
    expect(typeof result.current.runCode).toBe("function");
  });

  it("deve executar runCode com sucesso", async () => {
    const mockResponse = { terminalOutput: "Hello", isCorrect: true, tip: "Boa!" };
    (api.post as any).mockResolvedValue({ data: mockResponse });

    const { result } = renderHook(() => useRunCode());

    let response;
    await act(async () => {
      response = await result.current.runCode("q1", "Questão teste", "resposta");
    });

    expect(api.post).toHaveBeenCalledWith("/api/open_answer", {
      questionId: "q1",
      questionStatement: "Questão teste",
      answer: "resposta",
    });
    expect(response).toEqual(mockResponse);
    expect(result.current.result).toEqual(mockResponse);
    expect(result.current.loading).toBe(false);
  });

  it("deve tratar erro corretamente", async () => {
    const error = new Error("Falha");
    (api.post as any).mockRejectedValue(error);

    const { result } = renderHook(() => useRunCode());

    let response;
    await act(async () => {
      response = await result.current.runCode("q1", "Questão teste", "resposta");
    });

    expect(response).toBeNull();
    expect(result.current.result).toBeNull();
    expect(result.current.loading).toBe(false);
    expect(toast.error).toHaveBeenCalledWith("Erro ao executar o código: Falha");
  });

  it("deve manter loading true durante a execução", async () => {
    let resolvePromise: Function;
    (api.post as any).mockImplementation(
      () =>
        new Promise((resolve) => {
          resolvePromise = resolve;
        })
    );

    const { result } = renderHook(() => useRunCode());

    act(() => {
      result.current.runCode("q1", "Questão teste", "resposta");
    });

    expect(result.current.loading).toBe(true);

    await act(async () => {
      resolvePromise({ data: { terminalOutput: "ok", isCorrect: true, tip: "" } });
    });

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.result).toEqual({
      terminalOutput: "ok",
      isCorrect: true,
      tip: "",
    });
  });
});
