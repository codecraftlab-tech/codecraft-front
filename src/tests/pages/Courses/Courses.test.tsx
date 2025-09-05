import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, vi, beforeEach, expect, Mock } from "vitest";
import { useCourses } from "@/hooks/useCourses";
import { useTrails } from "@/hooks/useTrails";
import { useTrail } from "@/hooks/useTrail";
import { Courses } from "@/pages/Courses";

vi.mock("@/hooks/useCourses", () => ({
  useCourses: vi.fn(),
}));

vi.mock("@/hooks/useTrails", () => ({
  useTrails: vi.fn(),
}));

vi.mock("@/hooks/useTrail", () => ({
  useTrail: vi.fn(),
}));

vi.mock("@/components/Courses/CoursesCard", () => ({
  CoursesCard: ({ title }: { title: string }) => <div>{title}</div>,
}));

vi.mock("@/components/common/Loading", () => ({
  Loading: () => <div>Loading...</div>,
}));

vi.mock("@/components/common/Sidebar", () => ({
  Sidebar: () => <div>Sidebar</div>,
}));

vi.mock("@/components/common/SearchBar", () => ({
  SearchBar: () => <div>SearchBar</div>,
}));

describe("Courses component", () => {
  const mockCourses = [
    { id: "1", title: "Curso A", workload: 10 },
    { id: "2", title: "Curso B", workload: 20 },
  ];

  const mockTrails = [
    { id: "t1", name: "Trilha 1" },
    { id: "t2", name: "Trilha 2" },
  ];

  const mockTrailCourses = {
    courses: { content: [{ id: "3", title: "Curso C", workload: 15 }] },
  };

  beforeEach(() => {
    vi.clearAllMocks();
    (useCourses as unknown as Mock).mockReturnValue({
      courses: mockCourses,
      loading: false,
      error: null,
    });
    (useTrails as unknown as Mock).mockReturnValue({
      trails: mockTrails,
    });
    (useTrail as unknown as Mock).mockReturnValue({
      trail: mockTrailCourses,
      loading: false,
      error: null,
    });
  });

  it("renderiza cursos e componentes básicos", () => {
    render(<Courses />);
    expect(screen.getByText("Cursos")).toBeInTheDocument();
    expect(screen.getByText("Curso A")).toBeInTheDocument();
    expect(screen.getByText("Curso B")).toBeInTheDocument();
    expect(screen.getByText("Sidebar")).toBeInTheDocument();
    expect(screen.getByText("SearchBar")).toBeInTheDocument();
  });

  it("mostra Loading quando loading = true", () => {
    (useCourses as unknown as Mock).mockReturnValue({
      courses: [],
      loading: true,
      error: null,
    });

    render(<Courses />);
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  it("mostra erro quando error existe", () => {
    (useCourses as unknown as Mock).mockReturnValue({
      courses: [],
      loading: false,
      error: "Erro ao carregar cursos",
    });

    render(<Courses />);
    expect(screen.getByText("Erro ao carregar cursos")).toBeInTheDocument();
  });

  it("filtra cursos pelo input de busca", () => {
    render(<Courses />);
    const input = screen.getByPlaceholderText("Buscar curso") as HTMLInputElement;

    fireEvent.change(input, { target: { value: "A" } });
    expect(screen.getByText("Curso A")).toBeInTheDocument();
    expect(screen.queryByText("Curso B")).toBeNull();
  });

  it("filtra cursos de uma trilha selecionada", () => {
    render(<Courses />);
    const select = screen.getByRole("combobox") as HTMLSelectElement;

    fireEvent.change(select, { target: { value: "t1" } });
    expect(screen.getByText("Curso C")).toBeInTheDocument();
    expect(screen.queryByText("Curso A")).toBeNull();
  });

  it("mostra mensagem quando nenhum curso é encontrado", () => {
    render(<Courses />);
    const input = screen.getByPlaceholderText("Buscar curso") as HTMLInputElement;

    fireEvent.change(input, { target: { value: "XYZ" } });
    expect(screen.getByText("Nenhum curso encontrado 😕")).toBeInTheDocument();
  });
});
