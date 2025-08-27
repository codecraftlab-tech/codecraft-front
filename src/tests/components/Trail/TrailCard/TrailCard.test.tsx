import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, vi, beforeEach, expect } from "vitest";
import { BrowserRouter } from "react-router-dom";
import { TrailCard } from "@/components/Trail/TrailCard";
import { Trail } from "@/interfaces/Trail";

describe("TrailCard", () => {
  const mockTrail: Trail = {
    id: "1",
    name: "Trilha Teste",
    img: undefined,
    description: "Descrição da trilha",
    isActive: true,
    courses: {
      content: [],
    },
  };

  const onClick = vi.fn();
  const onHover = vi.fn();
  const onLeave = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  const renderComponent = (isSelected = false) =>
    render(
      <BrowserRouter>
        <TrailCard trail={mockTrail} isSelected={isSelected} onClick={onClick} onHover={onHover} onLeave={onLeave} />
      </BrowserRouter>
    );

  it("deve renderizar o nome da trilha", () => {
    renderComponent();
    expect(screen.getByText("Trilha Teste")).toBeInTheDocument();
  });

  it("deve renderizar a imagem padrão quando não há img fornecida", () => {
    renderComponent();
    const img = screen.getByRole("img");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("alt", "Trilha Teste");
  });

  it("deve aplicar estilo de seleção quando isSelected é true", () => {
    renderComponent(true);
    const card = screen.getByText("Trilha Teste").parentElement?.parentElement;
    expect(card).toHaveStyle("background: linear-gradient(45deg, #F27B13, #39BFA7, #1F64BF)");
  });

  it("deve chamar onClick ao clicar no card", () => {
    renderComponent();
    const card = screen.getByText("Trilha Teste").parentElement?.parentElement!;
    fireEvent.click(card);
    expect(onClick).toHaveBeenCalled();
  });

  it("deve chamar onHover e onLeave nos eventos de mouse", () => {
    renderComponent();
    const card = screen.getByText("Trilha Teste").parentElement?.parentElement!;
    fireEvent.mouseEnter(card);
    expect(onHover).toHaveBeenCalled();
    fireEvent.mouseLeave(card);
    expect(onLeave).toHaveBeenCalled();
  });

  it("link deve direcionar para a página correta", () => {
    renderComponent();
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/trail/1");
  });
});
