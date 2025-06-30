import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { Login } from "@/pages/Login";

vi.mock("react-hot-toast", () => ({
  __esModule: true,
  default: { error: vi.fn(), success: vi.fn() },
  Toaster: () => <div data-testid="toaster" />,
}));

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => vi.fn(),
  };
});

describe("Login", () => {
  beforeEach(() => {
    render(
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    );
  });

  it("Deve renderizar a logo, título e campos de formulário", () => {
    expect(screen.getByAltText("Logo CodeCraft")).toBeInTheDocument();
    expect(screen.getByLabelText("E-mail")).toBeInTheDocument();
    expect(screen.getByLabelText("Senha")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /entrar/i })).toBeInTheDocument();
  });

  it("Deve permitir digitar nos campos de e-mail e senha", () => {
    const emailInput = screen.getByLabelText("E-mail");
    const passwordInput = screen.getByLabelText("Senha");

    fireEvent.change(emailInput, { target: { value: "teste@exemplo.com" } });
    fireEvent.change(passwordInput, { target: { value: "123456" } });

    expect(emailInput).toHaveValue("teste@exemplo.com");
    expect(passwordInput).toHaveValue("123456");
  });

  it("Deve exibir erro ao submeter e-mail inválido", async () => {
    const emailInput = screen.getByLabelText("E-mail");
    const passwordInput = screen.getByLabelText("Senha");
    const submitButton = screen.getByRole("button", { name: /entrar/i });

    fireEvent.change(emailInput, { target: { value: "email-invalido" } });
    fireEvent.change(passwordInput, { target: { value: "Senha123!" } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText("Formato de e-mail inválido")).toBeInTheDocument();
    });
  });

  it("Deve exibir erro ao submeter senha vazia", async () => {
    const emailInput = screen.getByLabelText("E-mail");
    const passwordInput = screen.getByLabelText("Senha");
    const submitButton = screen.getByRole("button", { name: /entrar/i });

    fireEvent.change(emailInput, { target: { value: "teste@exemplo.com" } });
    fireEvent.change(passwordInput, { target: { value: "" } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText("Senha é obrigatória")).toBeInTheDocument();
    });
  });

  it("Deve renderizar os botões de login com Google e GitHub", () => {
    expect(screen.getByText("Google")).toBeInTheDocument();
    expect(screen.getByText("GitHub")).toBeInTheDocument();
  });

  it("Deve renderizar os links de navegação", () => {
    expect(screen.getByText("Esqueci minha senha")).toBeInTheDocument();
    expect(screen.getByText(/Cadastre-se/i)).toBeInTheDocument();
  });
});
