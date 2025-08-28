import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { useUser } from "@/hooks/useUser";
import { AuthContext } from "@/contexts/AuthContext";
import { api } from "@/services/api";
import toast from "react-hot-toast";

vi.mock("@/services/api");
vi.mock("react-hot-toast");

describe("useUser", () => {
  const mockUser = {
    token: "abc123",
    user: {
      id: "1",
      name: "Teste",
      email: "teste@email.com",
      cpf: "12345678900",
      phoneNumber: "11999999999",
      birthDate: "2000-01-01",
      role: "user",
      plan: "basic",
      createdAt: new Date(),
      image: "https://example.com/avatar.png",
    },
  };

  const setLoggedInUser = vi.fn();
  const fetchUser = vi.fn();

  function wrapper({ children }: { children: React.ReactNode }) {
    return <AuthContext.Provider value={{ loggedInUser: mockUser, setLoggedInUser, fetchUser, loading: false }}>{children}</AuthContext.Provider>;
  }

  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it("Deve retornar o usuário do contexto", () => {
    const { result } = renderHook(() => useUser(), { wrapper });
    expect(result.current.user).toEqual(mockUser.user);
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it("Deve atualizar usuário corretamente", async () => {
    const updatedUser = { ...mockUser.user, name: "Atualizado" };
    (api.patch as any).mockResolvedValue({ data: updatedUser });

    const { result } = renderHook(() => useUser(), { wrapper });

    await act(async () => {
      const data = await result.current.updateUser({ name: "Atualizado" });
      expect(data).toEqual(updatedUser);
    });

    expect(setLoggedInUser).toHaveBeenCalledWith({ token: mockUser.token, user: updatedUser });
    expect(localStorage.getItem("loggedInUser")).toContain("Atualizado");
    expect(toast.success).toHaveBeenCalledWith("Usuário atualizado com sucesso!");
  });

  it("Deve lançar erro ao atualizar usuário", async () => {
    (api.patch as any).mockRejectedValue({ response: { data: "Erro" } });

    const { result } = renderHook(() => useUser(), { wrapper });

    await act(async () => {
      await expect(result.current.updateUser({ name: "Erro" })).rejects.toEqual({ response: { data: "Erro" } });
    });

    expect(toast.error).toHaveBeenCalledWith("Erro");
    expect(result.current.error).toBe("Erro");
  });

  it("Deve atualizar a foto de perfil e chamar fetchUser", async () => {
    (api.post as any).mockResolvedValue({});
    const { result } = renderHook(() => useUser(), { wrapper });

    const file = new File([""], "foto.png", { type: "image/png" });

    await act(async () => {
      await result.current.updateProfilePicture(file);
    });

    expect(fetchUser).toHaveBeenCalled();
    expect(toast.success).toHaveBeenCalledWith("Foto de perfil atualizada com sucesso!");
  });

  it("Deve lançar erro ao atualizar foto de perfil", async () => {
    (api.post as any).mockRejectedValue({ response: { data: { message: "Erro" } } });
    const { result } = renderHook(() => useUser(), { wrapper });

    const file = new File([""], "foto.png", { type: "image/png" });

    await act(async () => {
      await expect(result.current.updateProfilePicture(file)).rejects.toEqual({ response: { data: { message: "Erro" } } });
    });

    expect(toast.error).toHaveBeenCalledWith("Erro");
  });
});
