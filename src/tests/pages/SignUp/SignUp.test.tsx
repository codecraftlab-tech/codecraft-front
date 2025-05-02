import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { Signup } from "@/pages/SignUp";
import toast from "react-hot-toast";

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

describe("Signup", () => {
  beforeEach(() => {
    render(
      <BrowserRouter>
        <Signup />
      </BrowserRouter>
    );
  });

  it("Deve renderizar a logo, título e campos de formulário", () => {
    expect(screen.getByAltText("Logo CodeCraft")).toBeInTheDocument();
    expect(screen.getByLabelText("E-mail")).toBeInTheDocument();
    expect(screen.getByLabelText("Senha")).toBeInTheDocument();
    expect(screen.getByLabelText("Confirme sua senha")).toBeInTheDocument();
    expect(screen.getByText("Cadastrar")).toBeInTheDocument();
  });

  it("Deve permitir digitar nos campos de e-mail, senha e confirmar senha", () => {
    const emailInput = screen.getByLabelText("E-mail");
    const passwordInput = screen.getByLabelText("Senha");
    const confirmPasswordInput = screen.getByLabelText("Confirme sua senha");

    fireEvent.change(emailInput, { target: { value: "teste@exemplo.com" } });
    fireEvent.change(passwordInput, { target: { value: "Senha123!" } });
    fireEvent.change(confirmPasswordInput, { target: { value: "Senha123!" } });

    expect(emailInput).toHaveValue("teste@exemplo.com");
    expect(passwordInput).toHaveValue("Senha123!");
    expect(confirmPasswordInput).toHaveValue("Senha123!");
  });

  it("Deve exibir erro ao submeter e-mail inválido", () => {
    const emailInput = screen.getByLabelText("E-mail");
    const form = emailInput.closest("form") as HTMLFormElement;

    fireEvent.change(emailInput, { target: { value: "email-invalido" } });
    fireEvent.submit(form);

    expect(toast.error).toHaveBeenCalledWith("Formato de e-mail inválido");
  });

  it("Deve exibir erro quando as senhas não coincidirem", () => {
    const emailInput = screen.getByLabelText("E-mail");
    const passwordInput = screen.getByLabelText("Senha");
    const confirmPasswordInput = screen.getByLabelText("Confirme sua senha");
    const form = passwordInput.closest("form") as HTMLFormElement;

    fireEvent.change(emailInput, { target: { value: "teste@exemplo.com" } });
    fireEvent.change(passwordInput, { target: { value: "Senha123!" } });
    fireEvent.change(confirmPasswordInput, {
      target: { value: "SenhaErrada!" },
    });
    fireEvent.submit(form);

    expect(toast.error).toHaveBeenCalledWith("As senhas não coincidem!");
  });

  it("Deve exibir erro se a senha não for forte o suficiente", () => {
    const emailInput = screen.getByLabelText("E-mail");
    const passwordInput = screen.getByLabelText("Senha");
    const confirmPasswordInput = screen.getByLabelText("Confirme sua senha");
    const form = passwordInput.closest("form") as HTMLFormElement;

    fireEvent.change(emailInput, { target: { value: "teste@exemplo.com" } });
    fireEvent.change(passwordInput, { target: { value: "senha" } });
    fireEvent.change(confirmPasswordInput, { target: { value: "senha" } });
    fireEvent.submit(form);

    expect(toast.error).toHaveBeenCalledWith(
      "A senha deve conter ao menos 8 caracteres, incluindo letra maiúscula, minúscula, número e símbolo."
    );
  });

  it("Deve renderizar os botões de cadastro com Google e GitHub", () => {
    expect(screen.getByText("Google")).toBeInTheDocument();
    expect(screen.getByText("GitHub")).toBeInTheDocument();
  });

  it("Deve renderizar os links de navegação", () => {
    expect(screen.getByText("Faça login")).toBeInTheDocument();
  });
});
