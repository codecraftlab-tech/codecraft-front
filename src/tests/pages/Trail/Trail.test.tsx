import { render, screen } from "@testing-library/react";
import { describe, it, vi, beforeEach, expect } from "vitest";
import { Trail } from "@/pages/Trail";
import { MemoryRouter } from "react-router-dom";

vi.mock("@/hooks/useTrail");
vi.mock("@/components/Course/CourseCard", () => ({
  CourseCard: vi.fn(() => <div data-testid="course-card" />),
}));
vi.mock("@/components/common/Sidebar/Sidebar", () => ({
  Sidebar: vi.fn(() => <div data-testid="sidebar" />),
}));
vi.mock("@/components/common/SearchBar", () => ({
  SearchBar: vi.fn(() => <input data-testid="search-bar" />),
}));

import { useTrail } from "@/hooks/useTrail";
const mockUseTrail = useTrail as unknown as ReturnType<typeof vi.fn>;

describe("Trail", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const renderTrail = () =>
    render(
      <MemoryRouter>
        <Trail />
      </MemoryRouter>
    );

  it("deve mostrar Loading quando estiver carregando", () => {
    mockUseTrail.mockReturnValue({ trail: null, loading: true, error: null });
    renderTrail();

    expect(screen.getByLabelText("Carregando")).toBeInTheDocument();
  });

  it("deve mostrar mensagem de erro quando houver erro", () => {
    mockUseTrail.mockReturnValue({ trail: null, loading: false, error: "Erro ao carregar" });
    renderTrail();

    expect(screen.getByText(/Erro ao carregar/i)).toBeInTheDocument();
  });

  it("deve renderizar trilha com CourseCards quando carregado", () => {
    mockUseTrail.mockReturnValue({
      trail: {
        name: "Trilha Teste",
        courses: { content: [{ id: "course1" }, { id: "course2" }] },
      },
      loading: false,
      error: null,
    });
    renderTrail();

    expect(screen.getByText("Trilha Teste")).toBeInTheDocument();
    expect(screen.getAllByTestId("course-card")).toHaveLength(2);
    expect(screen.getByTestId("sidebar")).toBeInTheDocument();
    expect(screen.getByTestId("search-bar")).toBeInTheDocument();
  });
});
