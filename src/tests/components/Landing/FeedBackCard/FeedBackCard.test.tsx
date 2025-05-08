import { render, screen } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import { FeedBackCard } from "@/components/Landing/FeedBackCard";

describe("FeedBackCard", () => {
  beforeEach(() => {
    render(
      <FeedBackCard
        image="/avatar.png"
        name="João da Silva"
        description="Gostei muito da plataforma!"
        withShadow={true}
      />
    );
  });

  it("Deve renderizar o nome corretamente", () => {
    expect(screen.getByText("João da Silva")).toBeInTheDocument();
  });

  it("Deve renderizar a descrição corretamente", () => {
    expect(screen.getByText("Gostei muito da plataforma!")).toBeInTheDocument();
  });

  it("Deve renderizar a imagem com o src e alt corretos", () => {
    const image = screen.getByAltText("João da Silva");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "/avatar.png");
    expect(image).toHaveClass("w-[100px]");
  });

  it("Deve aplicar a classe de sombra quando 'withShadow' for verdadeiro", () => {
    const card = screen.getByText("João da Silva").closest("div");
    expect(card?.className).toMatch(/shadow-lg/);
  });

  it("Deve aplicar as classes base do componente", () => {
    const card = screen.getByText("João da Silva").closest("div");
    expect(card).toHaveClass("bg-[#F5F7FA]");
    expect(card).toHaveClass("rounded-[25px]");
    expect(card).toHaveClass("w-[417px]");
    expect(card).toHaveClass("text-center");
  });
});
