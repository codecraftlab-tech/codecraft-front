import { render, screen } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import { Tracks } from "@/components/Landing/Tracks";

describe("Tracks", () => {
  beforeEach(() => {
    render(<Tracks />);
  });

  it("Deve renderizar o título principal", () => {
    expect(
      screen.getByRole("heading", { name: /conheça nossas trilhas/i })
    ).toBeInTheDocument();
  });

  it("Deve renderizar o divisor com alt apropriado", () => {
    const divisor = screen.getByAltText("Divisor de dobra");
    expect(divisor).toBeInTheDocument();
    expect(divisor).toHaveAttribute(
      "src",
      expect.stringContaining("DIVISOR_DOBRA3_PNG")
    );
  });

  it("Deve renderizar todas as trilhas corretamente", () => {
    const trilhas = [
      "Algoritmos",
      "Design de UI/UX",
      "HTML",
      "Banco de Dados",
      "Móvel",
      "CSS",
      "JavaScript",
      "Java",
      "Jogos",
      "IA e Machine Learning",
    ];

    trilhas.forEach((nomeTrilha) => {
      expect(
        screen.getByRole("heading", { name: nomeTrilha })
      ).toBeInTheDocument();
    });
  });

  it("Deve renderizar o número correto de cards de trilha", () => {
    const cards = screen.getAllByRole("heading", { level: 2 });
    expect(cards.length).toBe(10);
  });

  it("Cada trilha deve ter a quantidade de unidades renderizada", () => {
    expect(screen.getByText(/7 Unidades/)).toBeInTheDocument();
    expect(screen.getByText(/10 Unidades/)).toBeInTheDocument();
    expect(screen.getByText(/14 Unidades/)).toBeInTheDocument();
  });

  it("Cada trilha deve ter um ícone com alt correto", () => {
    expect(screen.getByAltText("Algoritmos")).toBeInTheDocument();
    expect(screen.getByAltText("Design de UI/UX")).toBeInTheDocument();
    expect(screen.getByAltText("IA e Machine Learning")).toBeInTheDocument();
  });
});
