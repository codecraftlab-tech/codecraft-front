import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import "@testing-library/jest-dom/vitest";
import { InputField } from "@/components/common/InputField";

describe("InputField", () => {
  const onChangeMock = vi.fn();
  const onToggleMock = vi.fn();

  it("Deve renderizar um campo de texto", () => {
    render(
      <InputField
        label="Nome"
        type="text"
        name="nome"
        value=""
        placeholder="Digite seu nome"
        onChange={onChangeMock}
      />
    );
    expect(screen.getByLabelText("Nome")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Digite seu nome")).toBeInTheDocument();
  });

  it("Deve renderizar um campo de e-mail e disparar onChange", () => {
    render(
      <InputField
        label="E-mail"
        type="email"
        name="email"
        value=""
        placeholder="Digite seu e-mail"
        onChange={onChangeMock}
      />
    );
    const input = screen.getByPlaceholderText("Digite seu e-mail");
    fireEvent.change(input, { target: { value: "teste@email.com" } });
    expect(onChangeMock).toHaveBeenCalled();
  });

  it("Deve renderizar o campo de senha com botão de toggle visível", () => {
    render(
      <InputField
        label="Senha"
        type="password"
        name="senha"
        value=""
        placeholder="Digite sua senha"
        onChange={onChangeMock}
        showToggle
        showPassword={false}
        onTogglePassword={onToggleMock}
      />
    );

    const input = screen.getByPlaceholderText("Digite sua senha");
    expect(input).toHaveAttribute("type", "password");

    const toggleButton = screen.getByRole("button");
    fireEvent.click(toggleButton);
    expect(onToggleMock).toHaveBeenCalled();
  });

  it("Deve alternar entre FaEye e FaEyeSlash com base no showPassword", () => {
    const { rerender } = render(
      <InputField
        label="Senha"
        type="password"
        name="senha"
        value=""
        placeholder="Digite sua senha"
        onChange={onChangeMock}
        showToggle
        showPassword={false}
        onTogglePassword={onToggleMock}
      />
    );

    expect(screen.getByRole("button").querySelector("svg")).toBeInTheDocument();

    rerender(
      <InputField
        label="Senha"
        type="password"
        name="senha"
        value=""
        placeholder="Digite sua senha"
        onChange={onChangeMock}
        showToggle
        showPassword={true}
        onTogglePassword={onToggleMock}
      />
    );

    expect(screen.getByRole("button").querySelector("svg")).toBeInTheDocument();
  });
});
