import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import "@testing-library/jest-dom/vitest";
import { CallToAction } from "@/components/Landing/CallToAction";

describe("CallToAction", () => {
  it("Deve renderizar o componente com título, botões e estatísticas", () => {
    render(<CallToAction />);

    const heading = screen.getByRole("heading", {
      name: /aprenda programação de forma engajadora, personalizada e eficiente/i,
    });
    expect(heading).toBeInTheDocument();

    const botaoComeceAgora = screen.getByRole("button", {
      name: /comece agora/i,
    });
    expect(botaoComeceAgora).toBeInTheDocument();

    const botaoContato = screen.getByRole("button", {
      name: /contato/i,
    });
    expect(botaoContato).toBeInTheDocument();

    const estatisticas = [
      "50+",
      "Trilhas de Aprendizado",
      "100+",
      "Tutores Especializados",
      "5000+",
      "Avaliações Positivas",
    ];

    estatisticas.forEach((texto) => {
      expect(screen.getByText(texto)).toBeInTheDocument();
    });

    const botoes = screen.getAllByRole("button");
    expect(botoes).toHaveLength(2);
  });
});
