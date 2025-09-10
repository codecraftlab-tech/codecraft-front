import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, vi, beforeEach, expect } from "vitest";
import { Trails } from "@/pages/Trails";
import { MemoryRouter } from "react-router-dom";

vi.mock("@/hooks/useTrails");
vi.mock("@/components/Trail/TrailCard", () => ({
  TrailCard: vi.fn(({ trail, onClick, onHover, onLeave }) => (
    <div data-testid="trail-card" onClick={onClick} onMouseEnter={onHover} onMouseLeave={onLeave}>
      {trail.name}
    </div>
  )),
}));
vi.mock("@/components/common/Sidebar/Sidebar", () => ({
  Sidebar: vi.fn(() => <div data-testid="sidebar" />),
}));
vi.mock("@/components/common/SearchBar", () => ({
  SearchBar: vi.fn(() => <input data-testid="search-bar" />),
}));
vi.mock("@/components/common/Loading", () => ({
  Loading: vi.fn(({ color }) => <div>Loading {color}</div>),
}));

import { useTrails } from "@/hooks/useTrails";
const mockUseTrails = useTrails as unknown as ReturnType<typeof vi.fn>;

describe("Trails", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const renderTrails = () =>
    render(
      <MemoryRouter>
        <Trails />
      </MemoryRouter>
    );

  it("deve mostrar Loading quando estiver carregando", () => {
    mockUseTrails.mockReturnValue({ trails: [], loading: true });
    renderTrails();

    expect(screen.getByText(/Loading/i)).toBeInTheDocument();
  });

  it("deve renderizar TrailCards quando houver trilhas", () => {
    const mockTrails = [
      { id: "1", name: "Trilha 1", description: "Desc 1" },
      { id: "2", name: "Trilha 2", description: "Desc 2" },
      { id: "3", name: "Trilha 3", description: "Desc 3" },
      { id: "4", name: "Trilha 4", description: "Desc 4" },
    ];
    mockUseTrails.mockReturnValue({ trails: mockTrails, loading: false });
    renderTrails();

    expect(screen.getAllByTestId("trail-card")).toHaveLength(mockTrails.length);
    expect(screen.getByText("Trilha 1")).toBeInTheDocument();
    expect(screen.getByText("Trilha 2")).toBeInTheDocument();
    expect(screen.getByText("Trilha 3")).toBeInTheDocument();
    expect(screen.getByTestId("sidebar")).toBeInTheDocument();
    expect(screen.getByTestId("search-bar")).toBeInTheDocument();
  });

  it("deve permitir navegar para próximas trilhas", () => {
    const mockTrails = [
      { id: "1", name: "Trilha 1", description: "Desc 1" },
      { id: "2", name: "Trilha 2", description: "Desc 2" },
      { id: "3", name: "Trilha 3", description: "Desc 3" },
      { id: "4", name: "Trilha 4", description: "Desc 4" },
    ];
    mockUseTrails.mockReturnValue({ trails: mockTrails, loading: false });
    renderTrails();

    const nextButton = screen.getByLabelText("Próximo");
    fireEvent.click(nextButton);

    expect(screen.getByText("Trilha 4")).toBeInTheDocument();
  });

  it("deve mostrar descrição padrão quando nenhuma trilha está hover", () => {
    const mockTrails = [{ id: "1", name: "Trilha 1", description: "Desc 1" }];
    mockUseTrails.mockReturnValue({ trails: mockTrails, loading: false });
    renderTrails();

    expect(screen.getByText(/Aprenda a criar interfaces modernas/i)).toBeInTheDocument();
  });
});
