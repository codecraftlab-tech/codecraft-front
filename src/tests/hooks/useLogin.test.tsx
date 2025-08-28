import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, type Mock } from "vitest";
import { useLogin } from "@/hooks/useLogin";
import { api } from "@/services/api";
import { AuthContext } from "@/contexts/AuthContext";
import toast from "react-hot-toast";
import { MemoryRouter } from "react-router-dom";

vi.mock("@/services/api");
vi.mock("react-hot-toast");
vi.mock("react-router-dom", async () => {
  const actual: any = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: vi.fn(),
  };
});

describe("useLogin", () => {
  const mockSetLoggedInUser = vi.fn();
  const wrapper = ({ children }: any) => (
    <AuthContext.Provider value={{ loggedInUser: null, setLoggedInUser: mockSetLoggedInUser, fetchUser: vi.fn(), loading: false }}>
      <MemoryRouter>{children}</MemoryRouter>
    </AuthContext.Provider>
  );

  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it("Deve navegar para /dashboard quando trustedToken existe e login é bem-sucedido", async () => {
    localStorage.setItem("trustedToken", "trusted123");
    (api.post as any).mockResolvedValue({ status: 200, data: { token: "abc123" } });

    const navigateMock = vi.fn();
    const { useNavigate } = await import("react-router-dom");
    (useNavigate as Mock).mockReturnValue(navigateMock);

    const { result } = renderHook(() => useLogin(), { wrapper });

    await act(async () => {
      await result.current.login({ usernameOrEmail: "teste@test.com", password: "123456" });
    });

    expect(mockSetLoggedInUser).toHaveBeenCalledWith({ token: "abc123", user: {} });
    expect(navigateMock).toHaveBeenCalledWith("/dashboard");
    expect(localStorage.getItem("loggedInUser")).toContain("abc123");
  });

  it("Deve navegar para /verify-code quando trustedToken não existe", async () => {
    (api.post as any).mockResolvedValue({ status: 200, data: {} });

    const navigateMock = vi.fn();
    const { useNavigate } = await import("react-router-dom");
    (useNavigate as Mock).mockReturnValue(navigateMock);

    const { result } = renderHook(() => useLogin(), { wrapper });

    await act(async () => {
      await result.current.login({ usernameOrEmail: "teste@test.com", password: "123456" });
    });

    expect(navigateMock).toHaveBeenCalledWith("/verify-code?origin=login");
  });

  it("Deve tratar erro na API e chamar toast.error", async () => {
    (api.post as any).mockRejectedValue({ response: { data: "Erro de login" } });

    const { result } = renderHook(() => useLogin(), { wrapper });

    await act(async () => {
      await result.current.login({ usernameOrEmail: "teste@test.com", password: "123456" });
    });

    expect(toast.error).toHaveBeenCalledWith("Erro de login");
    expect(result.current.isLoading).toBe(false);
  });
});
