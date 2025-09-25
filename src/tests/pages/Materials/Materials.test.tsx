import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, vi, beforeEach, expect, Mock } from "vitest";
import { Materials } from "@/pages/Materials";
import { useCourses } from "@/hooks/useCourses";
import { useEnrollment } from "@/hooks/useEnrollment";

vi.mock("@/hooks/useCourses", () => ({
  useCourses: vi.fn(),
}));

vi.mock("@/hooks/useEnrollment", () => ({
  useEnrollment: vi.fn(),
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

describe("Materials component", () => {
  const mockCourses = [
    { id: "1", title: "Curso A", description: "Descrição A" },
    { id: "2", title: "Curso B", description: "Descrição B" },
  ];

  const mockEnrollments = [
    { id: "e1", courseId: "1" },
    { id: "e2", courseId: "2" },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    (useCourses as unknown as Mock).mockReturnValue({
      courses: mockCourses,
      loading: false,
      error: null,
    });
    (useEnrollment as unknown as Mock).mockReturnValue({
      enrollments: mockEnrollments,
      loading: false,
    });
  });

  it("renderiza cursos e componentes básicos", () => {
    render(<Materials />);

    expect(screen.getByText("Materiais")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Curso A" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Curso B" })).toBeInTheDocument();
    expect(screen.getByText("Sidebar")).toBeInTheDocument();
    expect(screen.getByText("SearchBar")).toBeInTheDocument();
  });

  it("mostra Loading quando loading = true", () => {
    (useCourses as unknown as Mock).mockReturnValue({
      courses: [],
      loading: true,
      error: null,
    });
    render(<Materials />);
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  it("mostra erro quando existe error", () => {
    (useCourses as unknown as Mock).mockReturnValue({
      courses: [],
      loading: false,
      error: "Erro ao carregar cursos",
    });
    render(<Materials />);
    expect(screen.getByText("Erro ao carregar cursos")).toBeInTheDocument();
  });

  it("filtra cursos pelo input de busca", () => {
    render(<Materials />);
    const input = screen.getByPlaceholderText("Buscar materiais") as HTMLInputElement;

    fireEvent.change(input, { target: { value: "A" } });

    expect(screen.getByRole("heading", { name: "Curso A" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Curso B" })).toBeNull();
  });

  it("filtra cursos pelo select de cursos", () => {
    render(<Materials />);
    const select = screen.getByRole("combobox") as HTMLSelectElement;

    fireEvent.change(select, { target: { value: "2" } });

    const courseCard = screen.getByRole("heading", { name: "Curso B" });
    expect(courseCard).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Curso A" })).toBeNull();
  });

  it("mostra mensagem quando nenhum curso é encontrado", () => {
    render(<Materials />);
    const input = screen.getByPlaceholderText("Buscar materiais") as HTMLInputElement;

    fireEvent.change(input, { target: { value: "XYZ" } });
    expect(screen.getByText("Nenhum curso encontrado.")).toBeInTheDocument();
  });
});
