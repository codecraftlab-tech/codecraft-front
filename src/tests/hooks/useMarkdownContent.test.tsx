import { renderHook, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { useMarkdownContent } from "@/hooks/useMarkdownContent";
import toast from "react-hot-toast";

vi.mock("react-hot-toast");

describe("useMarkdownContent", () => {
  const mockFetch = vi.fn();

  beforeEach(() => {
    vi.stubGlobal("fetch", mockFetch);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it("deve iniciar com o estado correto", () => {
    const { result } = renderHook(() => useMarkdownContent(null));

    expect(result.current.content).toBe("");
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it("deve definir loading como true ao iniciar a busca", () => {
    mockFetch.mockResolvedValue({ ok: true, text: () => Promise.resolve("conteúdo") });
    const { result } = renderHook(() => useMarkdownContent("http://example.com/content.md"));
    expect(result.current.loading).toBe(true);
  });

  it("deve preencher o conteúdo e terminar o loading em caso de sucesso", async () => {
    const mockContent = "## Título de Teste";
    mockFetch.mockResolvedValue({
      ok: true,
      text: () => Promise.resolve(mockContent),
    });

    const { result } = renderHook(() => useMarkdownContent("http://example.com/content.md"));

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.content).toBe(mockContent);
    expect(result.current.error).toBeNull();
  });

  it("deve definir o erro se a resposta da API não for 'ok'", async () => {
    mockFetch.mockResolvedValue({ ok: false });

    const { result } = renderHook(() => useMarkdownContent("http://example.com/content.md"));

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.error).toBe("Não foi possível carregar o conteúdo da lição.");
    expect(toast.error).toHaveBeenCalledWith("Não foi possível carregar o conteúdo da lição.");
    expect(result.current.content).toBe("");
  });

  it("deve definir o erro se a chamada fetch falhar (rejeitar)", async () => {
    mockFetch.mockRejectedValue(new Error("Network failure"));

    const { result } = renderHook(() => useMarkdownContent("http://example.com/content.md"));

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.error).toBe("Não foi possível carregar o conteúdo da lição.");
    expect(toast.error).toHaveBeenCalledWith("Não foi possível carregar o conteúdo da lição.");
    expect(result.current.content).toBe("");
  });
});
