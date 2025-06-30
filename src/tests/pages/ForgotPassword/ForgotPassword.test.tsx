import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { ForgotPassword } from "@/pages/ForgotPassword";
import { BrowserRouter } from "react-router-dom";
import { api } from "@/services/api";
import toast from "react-hot-toast";

vi.mock("react-hot-toast", () => ({
  default: {
    error: vi.fn(),
    success: vi.fn(),
  },
  Toaster: () => <div />,
}));

vi.mock("@/services/api", () => ({
  api: {
    post: vi.fn(),
  },
}));

const renderComponent = () =>
  render(
    <BrowserRouter>
      <ForgotPassword />
    </BrowserRouter>
  );

describe("ForgotPassword", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    renderComponent();
  });

  it("Deve renderizar o logo", () => {
    expect(screen.getByAltText(/imagem do card/i)).toBeInTheDocument();
  });

  it("Deve renderizar texto explicativo", () => {
    expect(screen.getByText(/esqueceu sua senha\?/i)).toBeInTheDocument();
    expect(screen.getByText(/informe o e-mail associado à sua matrícula/i)).toBeInTheDocument();
  });

  it("Deve renderizar input de email e botão de enviar", () => {
    expect(screen.getByPlaceholderText(/digite seu email/i)).toBeInTheDocument();
    const button = screen.getByRole("button", { name: /redefinir senha/i });
    expect(button).toBeInTheDocument();
    expect(button).not.toBeDisabled();
  });

  it("Deve renderizar link para voltar ao login", () => {
    expect(screen.getByText(/voltar ao login/i)).toBeInTheDocument();
  });

  it("Deve mostrar erro ao submeter com email vazio", async () => {
    const button = screen.getByRole("button", { name: /redefinir senha/i });
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText(/e-mail obrigatório/i)).toBeInTheDocument();
    });
  });

  it("Deve mostrar erro ao submeter email inválido", async () => {
    const input = screen.getByPlaceholderText(/digite seu email/i);
    fireEvent.change(input, { target: { value: "email-invalido" } });

    const button = screen.getByRole("button", { name: /redefinir senha/i });
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText(/e-mail inválido/i)).toBeInTheDocument();
    });
  });

  it("Deve chamar api e navegar após submissão válida", async () => {
    const fakeEmail = "user@example.com";
    (api.post as any).mockResolvedValueOnce({ status: 200 });

    const input = screen.getByPlaceholderText(/digite seu email/i);
    fireEvent.change(input, { target: { value: fakeEmail } });

    const button = screen.getByRole("button", { name: /redefinir senha/i });
    fireEvent.click(button);

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith("/api/auth/password/reset-request", {
        email: fakeEmail,
      });
    });

    expect(toast.error).not.toHaveBeenCalled();
  });

  it("Deve mostrar toast de erro se API falhar", async () => {
    (api.post as any).mockRejectedValueOnce(new Error("Erro na API"));

    const input = screen.getByPlaceholderText(/digite seu email/i);
    fireEvent.change(input, { target: { value: "user@example.com" } });

    const button = screen.getByRole("button", { name: /redefinir senha/i });
    fireEvent.click(button);

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith("Erro ao enviar e-mail de redefinição.");
    });
  });

  it("Deve desabilitar botão durante submissão", async () => {
    let resolveApi: () => void;
    const apiPromise = new Promise<void>((resolve) => {
      resolveApi = resolve;
    });

    (api.post as any).mockReturnValue(apiPromise);

    const input = screen.getByPlaceholderText(/digite seu email/i);
    fireEvent.change(input, { target: { value: "user@example.com" } });

    const button = screen.getByRole("button", { name: /redefinir senha/i });
    fireEvent.click(button);

    expect(button).toBeDisabled();

    resolveApi!();
    await waitFor(() => {
      expect(button).not.toBeDisabled();
    });
  });
});
