import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { ResetPassword } from "@/pages/ResetPassword";
import { MemoryRouter } from "react-router-dom";
import { AuthContext } from "@/contexts/AuthContext";
import { api } from "@/services/api";
import toast from "react-hot-toast";

const mockNavigate = vi.fn();

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual<typeof import("react-router-dom")>("react-router-dom");

  return {
    __esModule: true,
    ...actual,
    useSearchParams: () => [new URLSearchParams("token=fake-token")] as any,
    useNavigate: () => mockNavigate,
  };
});

vi.mock("react-hot-toast", async () => {
  const actual = await vi.importActual<typeof import("react-hot-toast")>("react-hot-toast");

  return {
    __esModule: true,
    ...actual,
    default: {
      ...actual.default,
      error: vi.fn(),
      success: vi.fn(),
    },
    Toaster: () => <div data-testid="toaster" />,
  };
});

vi.mock("@/services/api", () => ({
  api: {
    post: vi.fn(),
  },
}));

const loggedInUserMock = {
  token: "fake-token",
  user: {
    id: "1",
    username: "johndoe",
    name: "John Doe",
    email: "john@example.com",
    cpf: "12345678900",
    phoneNumber: "11999999999",
    birthDate: "1990-01-01",
    role: "user",
    plan: "basic",
    createdAt: new Date("2023-01-01T00:00:00Z"),
  },
};

const renderWithContext = () =>
  render(
    <AuthContext.Provider value={{ loggedInUser: loggedInUserMock, setLoggedInUser: vi.fn(), loading: false, fetchUser: async () => {} }}>
      <MemoryRouter initialEntries={["/reset-password"]}>
        <ResetPassword />
      </MemoryRouter>
    </AuthContext.Provider>
  );

describe("ResetPassword", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("Deve renderizar os campos de senha", () => {
    renderWithContext();

    expect(screen.getByPlaceholderText("Digite sua nova senha")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Digite sua nova senha novamente")).toBeInTheDocument();
  });

  it("Deve exibir erro se as senhas forem diferentes", async () => {
    renderWithContext();

    fireEvent.change(screen.getByPlaceholderText("Digite sua nova senha"), {
      target: { value: "SenhaValida1!" },
    });

    fireEvent.change(screen.getByPlaceholderText("Digite sua nova senha novamente"), {
      target: { value: "OutraSenha2@" },
    });

    fireEvent.click(screen.getByRole("button", { name: /redefinir senha/i }));

    await waitFor(() => {
      expect(screen.getByText("As senhas não coincidem")).toBeInTheDocument();
    });
  });

  it("Deve enviar formulário com sucesso", async () => {
    const postMock = vi.spyOn(api, "post").mockResolvedValueOnce({});

    renderWithContext();

    fireEvent.change(screen.getByPlaceholderText("Digite sua nova senha"), {
      target: { value: "SenhaValida1!" },
    });

    fireEvent.change(screen.getByPlaceholderText("Digite sua nova senha novamente"), {
      target: { value: "SenhaValida1!" },
    });

    fireEvent.click(screen.getByRole("button", { name: /redefinir senha/i }));

    await waitFor(() => {
      expect(postMock).toHaveBeenCalledWith("/api/auth/password/reset", {
        token: "fake-token",
        newPassword: "SenhaValida1!",
      });

      expect(toast.success).toHaveBeenCalledWith("Senha redefinida com sucesso!");
      expect(mockNavigate).toHaveBeenCalledWith("/login");
    });
  });

  it("Deve mostrar erro ao falhar redefinição de senha", async () => {
    vi.spyOn(api, "post").mockRejectedValueOnce({
      response: { data: { message: "Erro ao redefinir senha" } },
    });

    renderWithContext();

    fireEvent.change(screen.getByPlaceholderText("Digite sua nova senha"), {
      target: { value: "SenhaValida1!" },
    });

    fireEvent.change(screen.getByPlaceholderText("Digite sua nova senha novamente"), {
      target: { value: "SenhaValida1!" },
    });

    fireEvent.click(screen.getByRole("button", { name: /redefinir senha/i }));

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith("Erro ao redefinir senha");
    });
  });
});
