import { renderHook } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { useCourses } from "@/hooks/useCourses";
import { api } from "@/services/api";
import { waitFor } from "@testing-library/react";

vi.mock("@/services/api");

describe("useCourses", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("Deve iniciar com estado correto", () => {
    const { result } = renderHook(() => useCourses());
    expect(result.current.courses).toEqual([]);
    expect(result.current.loading).toBe(true);
    expect(result.current.error).toBeNull();
  });

  it("Deve preencher courses e terminar loading quando API tiver sucesso", async () => {
    const mockCourses = [
      { id: "1", title: "Curso 1", img: "img1.png", description: "Desc", category: "Cat", workload: 10 },
      { id: "2", title: "Curso 2", img: "img2.png", description: "Desc", category: "Cat", workload: 20 },
    ];

    (api.get as any).mockResolvedValue({ data: { content: mockCourses } });

    const { result } = renderHook(() => useCourses());

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.courses).toEqual(mockCourses);
    expect(result.current.error).toBeNull();
  });

  it("Deve setar error quando API falhar", async () => {
    (api.get as any).mockRejectedValue({ response: { data: { message: "Falha" } } });

    const { result } = renderHook(() => useCourses());

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.courses).toEqual([]);
    expect(result.current.error).toBe("Falha");
  });

  it("Deve setar error genérico quando API falhar sem message", async () => {
    (api.get as any).mockRejectedValue({});

    const { result } = renderHook(() => useCourses());

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.courses).toEqual([]);
    expect(result.current.error).toBe("Erro ao carregar cursos");
  });
});
