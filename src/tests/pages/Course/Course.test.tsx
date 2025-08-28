import { render, screen } from "@testing-library/react";
import { describe, it, vi, beforeEach, expect } from "vitest";
import { useCourse } from "@/hooks/useCourse";
import { useUnit } from "@/hooks/useUnit";
import { useParams, MemoryRouter } from "react-router-dom";
import { Course } from "@/pages/Course";

vi.mock("@/hooks/useCourse");
vi.mock("@/hooks/useUnit");
vi.mock("react-router-dom", async (importOriginal) => {
  const actualModule: any = await importOriginal();
  return {
    ...actualModule,
    useParams: vi.fn().mockReturnValue({ id: "course1" }),
    useLocation: vi.fn().mockReturnValue({ pathname: "/dashboard" }),
  };
});

vi.mock("@/components/Lesson/LessonPanel", () => ({
  LessonPanel: vi.fn(() => <div data-testid="lesson-panel" />),
}));

const mockUseCourse = useCourse as unknown as ReturnType<typeof vi.fn>;
const mockUseUnit = useUnit as unknown as ReturnType<typeof vi.fn>;
const mockUseParams = useParams as unknown as ReturnType<typeof vi.fn>;

describe("Course", () => {
  const mockCourse = {
    id: "course1",
    title: "Curso Teste",
    description: "Descrição",
    category: "Categoria",
    workload: 10,
    isActive: true,
    unitsPage: {
      content: [
        {
          id: "unit1",
          title: "Módulo 1",
          lessonsPage: {
            content: [{ id: "lesson1", title: "Lição 1" }],
          },
        },
      ],
    },
  };

  const mockUnit = {
    lessonsPage: {
      content: [{ id: "lesson1", title: "Lição 1" }],
    },
  };

  beforeEach(() => {
    vi.clearAllMocks();
    mockUseParams.mockReturnValue({ id: "course1" });
    mockUseCourse.mockReturnValue({ course: mockCourse, loading: false });
    mockUseUnit.mockReturnValue({ unit: mockUnit });
  });

  it("deve exibir título do curso", () => {
    render(
      <MemoryRouter>
        <Course />
      </MemoryRouter>
    );
    expect(screen.getByText("CURSO TESTE")).toBeInTheDocument();
  });

  it("deve renderizar LessonPanel quando houver lições", () => {
    render(
      <MemoryRouter>
        <Course />
      </MemoryRouter>
    );

    expect(screen.getByTestId("lesson-panel")).toBeInTheDocument();
  });

  it("deve mostrar fallback quando não houver lições", () => {
    mockUseUnit.mockReturnValue({ unit: { lessonsPage: { content: [] } } });

    render(
      <MemoryRouter>
        <Course />
      </MemoryRouter>
    );

    expect(screen.getByText(/Nenhuma lição disponível neste módulo./i)).toBeInTheDocument();
  });
});
