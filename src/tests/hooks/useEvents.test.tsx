import { renderHook } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { useEvents } from "@/hooks/useEvents";
import { api } from "@/services/api";
import { waitFor } from "@testing-library/react";
import toast from "react-hot-toast";

vi.mock("@/services/api");
vi.mock("react-hot-toast");

describe("useEvents", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("Deve iniciar com estado padrão", () => {
    const { result } = renderHook(() => useEvents());
    expect(result.current.events).toEqual([]);
    expect(result.current.loading).toBe(true);
    expect(result.current.error).toBeNull();
  });

  it("Deve preencher events e terminar loading quando API tiver sucesso", async () => {
    const mockEvents = [
      {
        id: "1",
        title: "Evento 1",
        image: "img1.png",
        description: "Descrição",
        location: "Local 1",
        eventDate: "2025-08-20",
        createdAt: "2025-08-01",
      },
      {
        id: "2",
        title: "Evento 2",
        image: "img2.png",
        description: "Descrição",
        location: "Local 2",
        eventDate: "2025-09-01",
        createdAt: "2025-08-01",
      },
    ];

    (api.get as any).mockResolvedValue({ data: mockEvents });

    const { result } = renderHook(() => useEvents());

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.events).toEqual(mockEvents);
    expect(result.current.error).toBeNull();
  });

  it("Deve setar error e chamar toast quando API falhar", async () => {
    (api.get as any).mockRejectedValue(new Error("Falha na API"));

    const { result } = renderHook(() => useEvents());

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.events).toEqual([]);
    expect(result.current.error).toBe("Erro ao carregar eventos");
    expect(toast.error).toHaveBeenCalledWith("Erro ao carregar eventos");
  });
});
