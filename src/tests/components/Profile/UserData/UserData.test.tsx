import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { AuthContext } from "@/contexts/AuthContext";
import { useUser } from "@/hooks/useUser";
import codeCoin from "@/assets/icons/code-coin.png";
import { UserData } from "@/components/Profile/UserData";

vi.mock("@/hooks/useUser");

const mockUpdateProfilePicture = vi.fn();

(vi.mocked(useUser) as any).mockReturnValue({
  updateProfilePicture: mockUpdateProfilePicture,
  user: null,
  loading: false,
  error: null,
});

describe("UserData Component", () => {
  const mockUser = {
    token: "abc123",
    user: {
      id: "1",
      name: "Mauricio Alves",
      email: "mauricio@test.com",
      cpf: "12345678900",
      phoneNumber: "11999999999",
      birthDate: "2000-01-01",
      role: "user",
      plan: "basic",
      createdAt: new Date("2025-08-20"),
      image: "https://example.com/avatar.png",
    },
  };

  const contextValue = {
    loggedInUser: mockUser,
    loading: false,
    setLoggedInUser: vi.fn(),
    fetchUser: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("Deve renderizar os dados do usuário corretamente", () => {
    render(
      <AuthContext.Provider value={contextValue}>
        <UserData />
      </AuthContext.Provider>
    );

    expect(screen.getByText("Perfil")).toBeInTheDocument();
    expect(screen.getByText("Mauricio")).toBeInTheDocument(); // primeiro nome
    expect(screen.getByText("mauricio@test.com")).toBeInTheDocument();
    expect(screen.getByText("Basic")).toBeInTheDocument(); // plano capitalizado
    expect(screen.getByText("User")).toBeInTheDocument(); // tipo de conta capitalizado
    expect(screen.getAllByAltText("Moeda do CodeCraft")[0]).toHaveAttribute("src", codeCoin);
    expect(screen.getByAltText("avatar do usuário")).toHaveAttribute("src", mockUser.user.image);
  });

  it("Deve renderizar Loading quando loading for true", () => {
    render(
      <AuthContext.Provider value={{ ...contextValue, loading: true }}>
        <UserData />
      </AuthContext.Provider>
    );

    expect(screen.getByLabelText("Carregando")).toBeInTheDocument();
  });

  it("Deve disparar input file ao clicar no botão 'Alterar foto'", () => {
    render(
      <AuthContext.Provider value={contextValue}>
        <UserData />
      </AuthContext.Provider>
    );

    const button = screen.getByText("Alterar foto");
    const hiddenInput = document.querySelector<HTMLInputElement>('input[type="file"]');

    hiddenInput && (hiddenInput.click = vi.fn());

    fireEvent.click(button);

    expect(hiddenInput?.click).toHaveBeenCalled();
  });

  it("Deve chamar updateProfilePicture ao selecionar um arquivo", () => {
    render(
      <AuthContext.Provider value={contextValue}>
        <UserData />
      </AuthContext.Provider>
    );

    const file = new File(["dummy content"], "foto.png", { type: "image/png" });
    const input = document.querySelector<HTMLInputElement>('input[type="file"]');

    input && fireEvent.change(input, { target: { files: [file] } });

    expect(mockUpdateProfilePicture).toHaveBeenCalledWith(file);
  });
});
