import { Loading } from "@/components/common/Loading/Loading";
import { render, screen } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";

describe("Loading Component", () => {
  const color = "#FF0000";

  beforeEach(() => {
    render(<Loading color={color} />);
  });

  it("Deve renderizar o SVG de carregamento", () => {
    const svg = screen.getByLabelText("Carregando");
    expect(svg).toBeInTheDocument();
  });

  it("Deve aplicar a cor recebida como prop", () => {
    const svg = screen.getByLabelText("Carregando");
    expect(svg).toHaveStyle({ color });
  });

  it("Deve conter o círculo com classe de opacidade 25", () => {
    const circle = screen.getByLabelText("Carregando").querySelector("circle");
    expect(circle).toHaveClass("opacity-25");
  });

  it("Deve conter o path com classe de opacidade 75", () => {
    const path = screen.getByLabelText("Carregando").querySelector("path");
    expect(path).toHaveClass("opacity-75");
  });
});
