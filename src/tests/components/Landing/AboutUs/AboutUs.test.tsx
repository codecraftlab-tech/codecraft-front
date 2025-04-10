import { render, screen } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import { AboutUs } from "@/components/Landing/AboutUs";

describe("AboutUs", () => {
  beforeEach(() => {
    render(<AboutUs />);
  });

  it("Deve renderizar o título principal", () => {
    expect(
      screen.getByRole("heading", { name: /quem somos\?/i })
    ).toBeInTheDocument();
  });

  it("Deve renderizar a imagem da equipe com alt apropriado", () => {
    const image = screen.getByAltText("Equipe CodeCraft");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute(
      "src",
      expect.stringContaining("equipe-codecraft")
    );
  });

  it("Deve renderizar os botões de navegação com ícones", () => {
    expect(screen.getByAltText("Seta Esquerda")).toBeInTheDocument();
    expect(screen.getByAltText("Seta Direita")).toBeInTheDocument();
  });

  it("Deve renderizar todos os parágrafos de texto", () => {
    const paragraphs = [
      /o codecraft nasceu na residência restic 36/i,
      /durante o hackathon, evoluímos da 15ª para a 6ª posição/i,
      /novos membros se uniram à equipe/i,
      /seguimos inovando para transformar o ensino/i,
    ];

    paragraphs.forEach((text) => {
      expect(screen.getByText(text)).toBeInTheDocument();
    });
  });
});
