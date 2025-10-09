import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, vi, expect, beforeEach, Mock } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { CourseStartModal } from "@/components/Course/CourseStartModal";
import { useEnrollment } from "@/hooks/useEnrollment";

const mockNavigate = vi.fn();
vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react-router-dom")>();
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

vi.mock("@/hooks/useEnrollment");

const mockUseEnrollment = useEnrollment as Mock;
const mockEnrollInCourse = vi.fn();

describe("CourseStartModal", () => {
  const baseProps = {
    isOpen: true,
    onClose: vi.fn(),
    courseId: "course-123",
  };

  beforeEach(() => {
    vi.clearAllMocks();
    mockUseEnrollment.mockReturnValue({
      enrollInCourse: mockEnrollInCourse,
      loading: false,
    });
  });

  const renderComponent = (props = baseProps) => {
    return render(
      <MemoryRouter>
        <CourseStartModal {...props} />
      </MemoryRouter>
    );
  };

  it("não deve renderizar se isOpen for false", () => {
    renderComponent({ ...baseProps, isOpen: false });
    expect(screen.queryByText(/Como você deseja começar/i)).not.toBeInTheDocument();
  });

  it("deve renderizar o conteúdo e os botões corretamente", () => {
    renderComponent();
    expect(screen.getByText("Como você deseja começar?")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Fazer Nivelamento" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Ir para o Curso" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Cancelar" })).toBeInTheDocument();
  });

  it("deve chamar onClose ao clicar em 'Cancelar'", () => {
    renderComponent();
    fireEvent.click(screen.getByRole("button", { name: "Cancelar" }));
    expect(baseProps.onClose).toHaveBeenCalledTimes(1);
  });

  it("deve ter o link de 'Fazer Nivelamento' correto e chamar onClose ao clicar", () => {
    renderComponent();
    const levelingLink = screen.getByRole("link", { name: "Fazer Nivelamento" });

    expect(levelingLink).toHaveAttribute("href", `/leveling/${baseProps.courseId}`);
    fireEvent.click(levelingLink);
    expect(baseProps.onClose).toHaveBeenCalledTimes(1);
  });

  it("deve desabilitar o botão 'Ir para o Curso' e mostrar 'Matriculando...' durante o carregamento", () => {
    mockUseEnrollment.mockReturnValue({
      enrollInCourse: mockEnrollInCourse,
      loading: true,
    });
    renderComponent();
    const goToCourseButton = screen.getByRole("button", { name: "Matriculando..." });
    expect(goToCourseButton).toBeInTheDocument();
    expect(goToCourseButton).toBeDisabled();
  });

  it("deve chamar enrollInCourse, onClose e navigate ao clicar em 'Ir para o Curso'", async () => {
    mockEnrollInCourse.mockResolvedValue({});
    renderComponent();
    const goToCourseButton = screen.getByRole("button", { name: "Ir para o Curso" });

    fireEvent.click(goToCourseButton);

    await waitFor(() => {
      expect(mockEnrollInCourse).toHaveBeenCalledWith(baseProps.courseId);
      expect(baseProps.onClose).toHaveBeenCalledTimes(1);
      expect(mockNavigate).toHaveBeenCalledWith(`/course/${baseProps.courseId}`);
    });
  });
});
