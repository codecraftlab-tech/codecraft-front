import { render, screen } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import { WelcomeBanner } from "@/components/Landing/WelcomeBanner";
import { MemoryRouter } from 'react-router-dom';

describe("WelcomeBanner", () => {
  beforeEach(() => {
    render(
      <MemoryRouter>
        <WelcomeBanner />
      </MemoryRouter>
    );
  });

  it("Deve renderizar o título principal", () => {
    expect(
      screen.getByRole("heading", {
        name: /aprenda a programar no seu ritmo com trilhas personalizadas/i,
      })
    ).toBeInTheDocument();
  });

  it("Deve renderizar o parágrafo de descrição", () => {
    expect(screen.getByText(/desenvolva habilidades reais com trilhas adaptativas/i)).toBeInTheDocument();
  });

  it("Deve renderizar o botão de call to action", () => {
    expect(screen.getByRole("button", { name: /experimente gratuitamente/i })).toBeInTheDocument();
  });

  it("Deve renderizar a imagem do mascote com alt correto em telas maiores", () => {
    const img = screen.getByAltText("Imagem do mascote");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", expect.stringContaining("MASCOTE.png"));
  });
});
