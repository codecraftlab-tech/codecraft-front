import { renderHook, waitFor } from "@testing-library/react";
import { describe, it, vi, beforeEach, expect, Mock } from "vitest";
import { useTrail } from "@/hooks/useTrail";
import { api } from "@/services/api";
import toast from "react-hot-toast";
import { Trail } from "@/interfaces/Trail";

vi.mock("@/services/api");
vi.mock("react-hot-toast");

describe("useTrail hook", () => {
  const mockTrail: Trail = {
    id: "t1",
    name: "Trilha Teste",
    description: "Descrição da trilha",
    isActive: true,
    courses: {
      content: [
        {
          id: "c1",
          title: "Curso 1",
          description: "Descrição do curso 1",
          category: "Categoria",
          workload: 10,
          isActive: true,
          unitsPage: { content: [] },
        },
      ],
    },
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("deve buscar a trilha e setar trail corretamente", async () => {
    (api.get as Mock).mockResolvedValue({ data: mockTrail });

    const { result } = renderHook(() => useTrail("t1"));

    await waitFor(() => expect(result.current.trail).toEqual(mockTrail));

    expect(result.current.error).toBeNull();
    expect(result.current.loading).toBe(false);
    expect(api.get).toHaveBeenCalledWith("/api/trails/t1");
  });

  it("deve setar error e chamar toast.error em caso de falha", async () => {
    (api.get as Mock).mockRejectedValue(new Error("Falha"));

    const { result } = renderHook(() => useTrail("t1"));

    await waitFor(() => expect(result.current.error).toBe("Erro ao carregar a trilha"));

    expect(result.current.trail).toBeNull();
    expect(result.current.loading).toBe(false);
    expect(toast.error).toHaveBeenCalledWith("Erro ao carregar a trilha");
  });

  it("não deve buscar se trailId estiver vazio", async () => {
    const { result } = renderHook(() => useTrail(""));

    expect(result.current.trail).toBeNull();
    expect(result.current.error).toBeNull();
    expect(result.current.loading).toBe(false);
    expect(api.get).not.toHaveBeenCalled();
  });
});
