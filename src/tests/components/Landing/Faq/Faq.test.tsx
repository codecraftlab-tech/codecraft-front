import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import "@testing-library/jest-dom/vitest";
import { Faq } from "@/components/Landing/Faq";

describe("Faq", () => {
  it("Deve renderizar o componente com título e perguntas", () => {
    render(<Faq />);

    const heading = screen.getByRole("heading", {
      name: /perguntas frequentes/i,
    });
    expect(heading).toBeInTheDocument();

    const perguntas = [
      "O CodeCraft é gratuito?",
      "O conteúdo é gravado ou ao vivo?",
      "Preciso de experiência para começar?",
      "Como as empresas podem usar o CodeCraft?",
      "Recebo certificado ao finalizar uma trilha?",
    ];

    perguntas.forEach((pergunta) => {
      const button = screen.getByRole("button", { name: pergunta });
      expect(button).toBeInTheDocument();
    });

    const botoes = screen.getAllByRole("button");
    expect(botoes).toHaveLength(perguntas.length);
  });
});
