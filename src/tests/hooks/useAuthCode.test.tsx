import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { useAuthCode } from "@/hooks/useAuthCode";
import { AuthContext } from "@/contexts/AuthContext";
import { MemoryRouter } from "react-router-dom";
import { api } from "@/services/api";
import toast from "react-hot-toast";

vi.mock("@/services/api");
vi.mock("react-hot-toast");

describe("useAuthCode", () => {
  const setLoggedInUserMock = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  function wrapper({ children }: { children: React.ReactNode }) {
    return (
      <MemoryRouter>
        <AuthContext.Provider value={{ loggedInUser: null, setLoggedInUser: setLoggedInUserMock, fetchUser: vi.fn(), loading: false }}>{children}</AuthContext.Provider>
      </MemoryRouter>
    );
  }

  it("Deve iniciar com isButtonDisabled false e countdown 0", () => {
    const { result } = renderHook(() => useAuthCode(), { wrapper });

    expect(result.current.isButtonDisabled).toBe(false);
    expect(result.current.countdown).toBe(0);
  });

  it("Deve chamar API, setLoggedInUser e armazenar localStorage em caso de sucesso", async () => {
    const mockResponse = { data: { token: "abc123" } };
    (api.post as any).mockResolvedValue(mockResponse);

    const { result } = renderHook(() => useAuthCode(), { wrapper });

    await act(async () => {
      await result.current.verifyCode({ code: "123456" }, "login");
    });

    expect(result.current.isButtonDisabled).toBe(true);
    expect(result.current.countdown).toBe(30);
    expect(setLoggedInUserMock).toHaveBeenCalledWith(mockResponse.data);
    expect(localStorage.getItem("loggedInUser")).toBe(JSON.stringify(mockResponse.data));
  });

  it("Deve mostrar toast e resetar estados em caso de erro", async () => {
    (api.post as any).mockRejectedValue(new Error("Erro"));

    const { result } = renderHook(() => useAuthCode(), { wrapper });

    await act(async () => {
      await result.current.verifyCode({ code: "123456" }, null);
    });

    expect(toast.error).toHaveBeenCalledWith("Código inválido ou erro na autenticação.");
    expect(result.current.isButtonDisabled).toBe(false);
    expect(result.current.countdown).toBe(0);
  });
});
