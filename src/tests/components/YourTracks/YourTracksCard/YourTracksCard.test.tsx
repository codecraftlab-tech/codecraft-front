import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, beforeEach, vi, expect } from "vitest";
import { YourTracksCard } from "@/components/YourTracks/YourTracksCard/YourTracksCard";
import * as courseHook from "@/hooks/useCourse";
import * as trailHook from "@/hooks/useTrail";
import * as enrollmentHook from "@/hooks/useEnrollment";

const mockNavigate = vi.fn();
vi.mock("react-router-dom", async () => {
  const actual: any = await vi.importActual("react-router-dom");
  return { ...actual, useNavigate: () => mockNavigate };
});

describe("YourTracksCard", () => {
  const mockEnrollInCourse = vi.fn();

  beforeEach(() => {
    vi.resetAllMocks();

    vi.spyOn(enrollmentHook, "useEnrollment").mockReturnValue({
      enrollments: [],
      loading: false,
      fetchEnrollments: vi.fn(),
      enrollInCourse: mockEnrollInCourse,
      enrollInTrail: vi.fn(),
      updateToNextLesson: vi.fn(),
    });

    vi.spyOn(courseHook, "useCourse").mockImplementation((courseId: string) => ({
      course: courseId
        ? {
            id: courseId,
            title: "Curso A",
            description: "Descrição do Curso A",
            category: "Categoria A",
            workload: 10,
            img: "img.png",
            isActive: true,
            unitsPage: { content: [] },
          }
        : null,
      loading: false,
      error: null,
      fetchCourse: vi.fn(),
    }));

    vi.spyOn(trailHook, "useTrail").mockImplementation((trailId: string) => ({
      trail: trailId
        ? {
            id: trailId,
            name: "Trilha A",
            description: "Descrição da Trilha A",
            isActive: true,
            img: "img.png",
            courses: { content: [] },
          }
        : null,
      loading: false,
      error: null,
      fetchTrail: vi.fn().mockResolvedValue(undefined),
    }));
  });

  it("mostra loading quando curso está carregando", () => {
    vi.spyOn(courseHook, "useCourse").mockReturnValue({
      course: null,
      loading: true,
      error: null,
      fetchCourse: vi.fn().mockResolvedValue(undefined),
    });

    render(<YourTracksCard courseId="1" />);
    expect(screen.getByLabelText(/carregando/i)).toBeInTheDocument();
  });

  it("mostra mensagem de curso não encontrado", () => {
    vi.spyOn(courseHook, "useCourse").mockReturnValue({
      course: null,
      loading: false,
      error: null,
      fetchCourse: vi.fn(),
    });

    render(<YourTracksCard courseId="1" />);
    expect(screen.getByText(/curso não encontrado/i)).toBeInTheDocument();
  });

  it("renderiza curso corretamente com botão", async () => {
    mockEnrollInCourse.mockResolvedValueOnce(undefined);

    render(<YourTracksCard courseId="1" />);
    expect(screen.getByRole("heading", { name: "Curso A" })).toBeInTheDocument();
    const btn = screen.getByRole("button", { name: "Continuar" });

    fireEvent.click(btn);

    await screen.findByRole("heading", { name: "Curso A" });
    expect(mockEnrollInCourse).toHaveBeenCalledWith("1");
    expect(mockNavigate).toHaveBeenCalledWith("/course/1");
  });

  it("mostra loading quando trilha está carregando", () => {
    vi.spyOn(trailHook, "useTrail").mockReturnValue({
      trail: null,
      loading: true,
      error: null,
      fetchTrail: vi.fn().mockResolvedValue(undefined),
    });

    render(<YourTracksCard trailId="1" />);
    expect(screen.getByLabelText(/carregando/i)).toBeInTheDocument();
  });

  it("mostra mensagem de trilha não encontrada", () => {
    vi.spyOn(trailHook, "useTrail").mockReturnValue({
      trail: null,
      loading: false,
      error: null,
      fetchTrail: vi.fn().mockResolvedValue(undefined),
    });

    render(<YourTracksCard trailId="1" />);
    expect(screen.getByText(/trilha não encontrada/i)).toBeInTheDocument();
  });

  it("renderiza trilha corretamente com botão", () => {
    render(<YourTracksCard trailId="1" />);

    expect(screen.getByRole("heading", { name: "Trilha A" })).toBeInTheDocument();
    const btn = screen.getByRole("button", { name: "Continuar" });
    fireEvent.click(btn);

    expect(mockNavigate).toHaveBeenCalledWith("/trail/1");
  });
});
