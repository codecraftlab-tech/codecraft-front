import { renderHook, waitFor } from "@testing-library/react";
import { describe, it, vi, beforeEach, expect, Mock } from "vitest";
import { useTrails } from "@/hooks/useTrails";
import { api } from "@/services/api";
import toast from "react-hot-toast";
import { Trail } from "@/interfaces/Trail";

vi.mock("@/services/api");
vi.mock("react-hot-toast");

describe("useTrails hook", () => {
  const mockTrails: Trail[] = [
    {
      id: "t1",
      name: "Trilha 1",
      description: "Descrição 1",
      isActive: true,
      courses: { content: [] },
    },
    {
      id: "t2",
      name: "Trilha 2",
      description: "Descrição 2",
      isActive: true,
      courses: { content: [] },
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("deve buscar trilhas e setar trails corretamente", async () => {
    (api.get as Mock).mockResolvedValue({
      data: { content: mockTrails, pageNumber: 0, pageSize: 2, totalElements: 2, totalPages: 1, first: true, last: true },
    });

    const { result } = renderHook(() => useTrails());

    await waitFor(() => {
      expect(result.current.trails).toEqual(mockTrails);
      expect(result.current.loading).toBe(false);
      expect(result.current.error).toBeNull();
    });
  });

  it("deve setar error e chamar toast.error em caso de falha", async () => {
    (api.get as Mock).mockRejectedValue(new Error("Falha"));

    const { result } = renderHook(() => useTrails());

    await waitFor(() => {
      expect(result.current.error).toBe("Erro ao carregar trilhas");
      expect(result.current.trails).toEqual([]);
      expect(result.current.loading).toBe(false);
    });

    expect(toast.error).toHaveBeenCalledWith("Erro ao carregar trilhas");
  });
});
