import { render, screen } from "@testing-library/react";
import { describe, it, vi, beforeEach, expect, Mock } from "vitest";
import { Trail } from "@/pages/Trail";
import { MemoryRouter } from "react-router-dom";
import { CourseCard } from "@/components/Course/CourseCard";
import CubeIcon from "@/assets/icons/Cuboapagado.png";
import CuboEmProgresso from "@/assets/icons/cuboprogresso.svg";
import CuboConcluido from "@/assets/icons/cuboconcluido.svg";
import * as TrailHook from "@/hooks/useTrail";
import * as AllCoursesProgressHook from "@/hooks/useCoursesProgress";

vi.mock("@/hooks/useTrail");
vi.mock("@/hooks/useCoursesProgress");
vi.mock("@/components/Course/CourseCard", () => ({
  CourseCard: vi.fn(() => null),
}));
vi.mock("@/components/common/Sidebar/Sidebar");
vi.mock("@/components/common/SearchBar");

const mockUseTrail = TrailHook.useTrail as Mock;
const mockUseAllCoursesProgress = AllCoursesProgressHook.useAllCoursesProgress as Mock;

describe("Trail Page", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const renderTrail = () =>
    render(
      <MemoryRouter>
        <Trail />
      </MemoryRouter>
    );

  it("deve mostrar Loading quando o 'useTrail' estiver carregando", () => {
    mockUseTrail.mockReturnValue({ trail: null, loading: true, error: null });
    mockUseAllCoursesProgress.mockReturnValue({ coursesProgress: [], loading: false, error: null });
    renderTrail();
    expect(screen.getByLabelText("Carregando")).toBeInTheDocument();
  });

  it("deve mostrar Loading quando o 'useAllCoursesProgress' estiver carregando", () => {
    mockUseTrail.mockReturnValue({ trail: null, loading: false, error: null });
    mockUseAllCoursesProgress.mockReturnValue({ coursesProgress: [], loading: true, error: null });
    renderTrail();
    expect(screen.getByLabelText("Carregando")).toBeInTheDocument();
  });

  it("deve renderizar os cursos com os ícones corretos baseados no status", () => {
    const trailData = {
      name: "Trilha de Teste",
      courses: {
        content: [
          { id: "1", title: "Curso Não Iniciado" },
          { id: "2", title: "Curso Em Progresso" },
          { id: "3", title: "Curso Concluído" },
        ],
      },
    };

    const progressData = [
      { course: { id: "2" }, status: "IN_PROGRESS" },
      { course: { id: "3" }, status: "COMPLETED" },
    ];

    mockUseTrail.mockReturnValue({ trail: trailData, loading: false, error: null });
    mockUseAllCoursesProgress.mockReturnValue({ coursesProgress: progressData, loading: false, error: null });

    renderTrail();

    expect(CourseCard).toHaveBeenCalledTimes(3);
    expect(CourseCard).toHaveBeenNthCalledWith(1, expect.objectContaining({ id: "1", img: CubeIcon, status: "NOT_STARTED" }), undefined);
    expect(CourseCard).toHaveBeenNthCalledWith(2, expect.objectContaining({ id: "2", img: CuboEmProgresso, status: "IN_PROGRESS" }), undefined);
    expect(CourseCard).toHaveBeenNthCalledWith(3, expect.objectContaining({ id: "3", img: CuboConcluido, status: "COMPLETED" }), undefined);
  });
});
