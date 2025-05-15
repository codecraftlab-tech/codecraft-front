import { render, screen } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import { WhoIsItForCard } from "@/components/Landing/WhoIsItForCard";

describe("WhoIsItForCard", () => {
  beforeEach(() => {
    render(
      <WhoIsItForCard
        className="text-red-500"
        withShadow
        image="/icon.svg"
        width="w-6"
        height="h-6"
      >
        Conteúdo do Card
      </WhoIsItForCard>
    );
  });

  it("Deve renderizar o conteúdo passado como children", () => {
    expect(screen.getByText("Conteúdo do Card")).toBeInTheDocument();
  });

  it("Deve aplicar as classes base corretamente", () => {
    const card = screen.getByText("Conteúdo do Card").closest("div");
    expect(card).toHaveClass("bg-[#F5F7FA]");
    expect(card).toHaveClass("w-[417px]");
    expect(card).toHaveClass("rounded-[25px]");
  });

  it("Deve aplicar a classe de sombra quando 'withShadow' é verdadeiro", () => {
    const card = screen.getByText("Conteúdo do Card").closest("div");
    expect(card?.className).toMatch(/shadow-\[0_12px_32px_#1D20261A\]/);
  });

  it("Deve aplicar a classe extra passada via className", () => {
    const card = screen.getByText("Conteúdo do Card").closest("div");
    expect(card).toHaveClass("text-red-500");
  });

  it("Deve renderizar a imagem com o src correto e classes de tamanho", () => {
    const img = screen.getByAltText("Ícone");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "/icon.svg");
    expect(img).toHaveClass("w-6");
    expect(img).toHaveClass("h-6");
  });
});
