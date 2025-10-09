import { render, screen } from "@testing-library/react";
import { describe, it, vi, expect, Mock } from "vitest";
import { VerticalProgressBars } from "@/components/Dashboard/VerticalProgressBar/VerticalProgressBar";
import { useAllCoursesProgress } from "@/hooks/useCoursesProgress";

vi.mock("@/hooks/useCoursesProgress");

const mockUseAllCoursesProgress = useAllCoursesProgress as Mock;

describe("VerticalProgressBars Component", () => {
  it("deve exibir o componente de Loading enquanto os dados são carregados", () => {
    mockUseAllCoursesProgress.mockReturnValue({ loading: true });

    render(<VerticalProgressBars />);
    expect(screen.getByLabelText("Carregando")).toBeInTheDocument();
  });

  it("deve exibir uma mensagem de erro se a busca falhar", () => {
    const errorMessage = "Falha ao carregar o progresso";
    mockUseAllCoursesProgress.mockReturnValue({ error: errorMessage, loading: false });

    render(<VerticalProgressBars />);
    expect(screen.getByText(errorMessage)).toBeInTheDocument();
  });

  it("deve exibir uma mensagem específica quando não houver cursos em progresso", () => {
    mockUseAllCoursesProgress.mockReturnValue({
      coursesProgress: [],
      loading: false,
      error: null,
    });

    render(<VerticalProgressBars />);
    expect(screen.getByText("Nenhum curso em progresso.")).toBeInTheDocument();
  });

  it("deve renderizar as barras de progresso quando houver cursos", () => {
    const mockData = [
      { course: { id: "1", title: "Curso de React" }, progress: 75 },
      { course: { id: "2", title: "Curso de Node" }, progress: 50 },
    ];
    mockUseAllCoursesProgress.mockReturnValue({
      coursesProgress: mockData,
      loading: false,
      error: null,
    });

    render(<VerticalProgressBars />);

    expect(screen.getByText("Cursos mais acessados")).toBeInTheDocument();
    expect(screen.getByText("Curso de React")).toBeInTheDocument();
    expect(screen.getByText("75%")).toBeInTheDocument();
    expect(screen.getByText("Curso de Node")).toBeInTheDocument();
    expect(screen.getByText("50%")).toBeInTheDocument();
  });

  it("deve renderizar no máximo 9 barras de progresso, mesmo que a API retorne mais", () => {
    const mockData = Array.from({ length: 12 }, (_, i) => ({
      course: { id: `${i}`, title: `Curso ${i + 1}` },
      progress: 10 * (i + 1),
    }));

    mockUseAllCoursesProgress.mockReturnValue({
      coursesProgress: mockData,
      loading: false,
      error: null,
    });

    render(<VerticalProgressBars />);

    const progressBars = screen.getAllByText(/%/);
    expect(progressBars).toHaveLength(9);

    expect(screen.queryByText("Curso 10")).not.toBeInTheDocument();
  });
});
