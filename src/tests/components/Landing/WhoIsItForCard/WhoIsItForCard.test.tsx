import { render, screen } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import { Card } from "@/components/Landing/WhoIsItForCard";

describe("WhoIsItForCard", () => {
  beforeEach(() => {
    render(
      <Card className="text-red-500" withShadow>
        <p>Conteúdo do Card</p>
      </Card>
    );
  });

  it("Deve renderizar o conteúdo passado como children", () => {
    expect(screen.getByText("Conteúdo do Card")).toBeInTheDocument();
  });

  it("Deve aplicar as classes base corretamente", () => {
    const card = screen.getByText("Conteúdo do Card").parentElement;
    expect(card).toHaveClass("bg-[#F5F7FA]");
    expect(card).toHaveClass("w-[417px]");
    expect(card).toHaveClass("h-[274px]");
    expect(card).toHaveClass("rounded-[25px]");
  });

  it("Deve aplicar a classe de sombra quando 'withShadow' é verdadeiro", () => {
    const card = screen.getByText("Conteúdo do Card").parentElement;
    expect(card?.className).toMatch(/shadow-\[0_12px_32px_#1D20261A\]/);
  });

  it("Deve aplicar a classe extra passada via className", () => {
    const card = screen.getByText("Conteúdo do Card").parentElement;
    expect(card).toHaveClass("text-red-500");
  });
});
