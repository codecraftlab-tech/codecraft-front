import { renderHook, act, waitFor } from "@testing-library/react";
import { describe, it, vi, beforeEach, expect } from "vitest";
import { useCourse } from "@/hooks/useCourse";
import { api } from "@/services/api";
import toast from "react-hot-toast";

vi.mock("@/services/api");
vi.mock("react-hot-toast");

describe("useCourse hook", () => {
  const mockCourse = {
    id: "course1",
    title: "Curso Teste",
    description: "Descrição",
    category: "Categoria",
    workload: 10,
    isActive: true,
    unitsPage: { content: [] },
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("deve buscar curso e setar course corretamente", async () => {
    (api.get as any).mockResolvedValue({ data: mockCourse });

    const { result } = renderHook(() => useCourse("course1"));

    expect(result.current.loading).toBe(true);

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.course).toEqual(mockCourse);
    expect(result.current.error).toBeNull();
  });

  it("deve setar error e chamar toast.error em caso de falha", async () => {
    (api.get as any).mockRejectedValue(new Error("Falha"));

    const { result } = renderHook(() => useCourse("course1"));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.course).toBeNull();
    expect(result.current.error).toBe("Erro ao carregar curso");
    expect(toast.error).toHaveBeenCalledWith("Erro ao carregar curso");
  });

  it("deve permitir chamar fetchCourse manualmente", async () => {
    (api.get as any).mockResolvedValue({ data: mockCourse });

    const { result } = renderHook(() => useCourse("course1"));

    await waitFor(() => expect(result.current.loading).toBe(false));

    act(() => {
      result.current.fetchCourse();
    });

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.course).toEqual(mockCourse);
    expect(result.current.error).toBeNull();
  });
});
