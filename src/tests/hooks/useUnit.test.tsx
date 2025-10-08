import { renderHook, waitFor } from "@testing-library/react";
import { describe, it, vi, beforeEach, expect, Mock } from "vitest";
import { useUnit } from "@/hooks/useUnit";
import { api } from "@/services/api";
import toast from "react-hot-toast";
import { Unit } from "@/interfaces/Unit";

vi.mock("@/services/api");
vi.mock("react-hot-toast");

describe("useUnit hook", () => {
  const mockUnit: Unit = {
    id: "unit1",
    title: "Módulo 1",
    description: "Descrição do módulo",
    minimumDuration: "1h",
    questionsQuantity: 5,
    moduleOrder: 1,
    level: 1,
    courseId: "course1",
    isActive: true,
    lessonsPage: {
      content: [
        {
          id: "lesson1",
          title: "Lição 1",
          content: "Conteúdo 1",
          urlVideo: "https://video1.com",
          questionsPage: {
            content: [],
          },
        },
        {
          id: "lesson2",
          title: "Lição 2",
          content: "Conteúdo 2",
          urlVideo: "https://video2.com",
          questionsPage: {
            content: [],
          },
        },
      ],
      pageNumber: 0,
      pageSize: 10,
      totalElements: 1,
      totalPages: 1,
      first: true,
      last: true,
    },
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("deve buscar unidade e setar unit corretamente", async () => {
    (api.get as Mock).mockResolvedValue({ data: mockUnit });

    const { result } = renderHook(() => useUnit("unit1"));

    await waitFor(() => {
      expect(result.current.unit).toEqual(mockUnit);
      expect(result.current.loading).toBe(false);
      expect(result.current.error).toBeNull();
    });
  });

  it("deve setar error e chamar toast.error em caso de falha", async () => {
    (api.get as Mock).mockRejectedValue(new Error("Falha"));

    const { result } = renderHook(() => useUnit("unit1"));

    await waitFor(() => {
      expect(result.current.error).toBe("Erro ao carregar unidade");
      expect(result.current.unit).toBeNull();
      expect(result.current.loading).toBe(false);
    });

    expect(toast.error).toHaveBeenCalledWith("Erro ao carregar unidade");
  });

  it("não deve buscar nada se unitId estiver vazio", async () => {
    const { result } = renderHook(() => useUnit(""));

    expect(result.current.loading).toBe(false);
    expect(result.current.unit).toBeNull();
    expect(result.current.error).toBeNull();
    expect(api.get).not.toHaveBeenCalled();
  });
});
