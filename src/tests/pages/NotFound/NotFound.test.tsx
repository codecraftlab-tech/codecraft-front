import { render, screen } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import { NotFound } from "@/pages/NotFound";
import { MemoryRouter } from "react-router-dom";

describe("NotFound Page", () => {
  beforeEach(() => {
    render(
      <MemoryRouter>
        <NotFound />
      </MemoryRouter>
    );
  });

  it("Deve renderizar o título 404", () => {
    const title = screen.getByRole("heading", { name: "404" });
    expect(title).toBeInTheDocument();
  });

  it("Deve renderizar a mensagem 'Página Não Encontrada.'", () => {
    const subtitle = screen.getByRole("heading", { name: /Página Não Encontrada./i });
    expect(subtitle).toBeInTheDocument();
  });

  it("Deve renderizar a descrição da página", () => {
    const description = screen.getByText(/A página que você procura não existe./i);
    expect(description).toBeInTheDocument();
  });

  it("Deve renderizar o botão com texto correto e URL", () => {
    const button = screen.getByRole("link", { name: /Voltar para o início/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute("href", "/");
  });
});
