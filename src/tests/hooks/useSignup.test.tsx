import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, Mock } from "vitest";
import { useSignup } from "@/hooks/useSignup";
import { api } from "@/services/api";
import toast from "react-hot-toast";
import { MemoryRouter, useNavigate } from "react-router-dom";

vi.mock("@/services/api");
vi.mock("react-hot-toast");
vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react-router-dom")>();
  return {
    ...actual,
    useNavigate: vi.fn(),
  };
});

describe("useSignup", () => {
  const navigateMock = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    (useNavigate as unknown as Mock).mockReturnValue(navigateMock); // ✅
  });

  it("Deve navegar para /verify-code?origin=signup quando cadastro for bem-sucedido", async () => {
    (api.post as any).mockResolvedValue({ status: 201 });

    const { result } = renderHook(() => useSignup(), {
      wrapper: ({ children }) => <MemoryRouter>{children}</MemoryRouter>,
    });

    await act(async () => {
      await result.current.signup({
        email: "teste@test.com",
        password: "123456",
        passwordConfirmation: "123456",
      });
    });

    expect(navigateMock).toHaveBeenCalledWith("/verify-code?origin=signup");
    expect(result.current.isLoading).toBe(false);
  });

  it("Deve chamar toast.error quando ocorrer erro no cadastro", async () => {
    (api.post as any).mockRejectedValue(new Error("Erro de rede"));

    const { result } = renderHook(() => useSignup(), {
      wrapper: ({ children }) => <MemoryRouter>{children}</MemoryRouter>,
    });

    await act(async () => {
      await result.current.signup({
        email: "teste@test.com",
        password: "123456",
        passwordConfirmation: "123456",
      });
    });

    expect(toast.error).toHaveBeenCalledWith("Erro ao cadastrar! Tente novamente.");
    expect(result.current.isLoading).toBe(false);
  });
});
