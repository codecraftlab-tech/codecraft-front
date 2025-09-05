import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, vi, beforeEach, expect, Mock } from "vitest";
import { BrowserRouter } from "react-router-dom";
import { CoursesCard } from "@/components/Courses/CoursesCard";

vi.mock("@/hooks/useCourse", () => ({
  useCourse: vi.fn(),
}));
vi.mock("@/hooks/useEnrollment", () => ({
  useEnrollment: vi.fn(),
}));
vi.mock("@/hooks/useUnit", () => ({
  useUnit: vi.fn(),
}));

import { useCourse } from "@/hooks/useCourse";
import { useEnrollment } from "@/hooks/useEnrollment";
import { useUnit } from "@/hooks/useUnit";

describe("CoursesCard", () => {
  const mockEnroll = vi.fn();

  const defaultCourse = {
    course: {
      unitsPage: {
        content: [{ id: "unit-1" }],
      },
    },
    loading: false,
  };

  const defaultUnit = {
    unit: {
      lessonsPage: {
        content: [{ id: "lesson-1" }],
      },
    },
    loading: false,
  };

  const defaultEnrollment = {
    enroll: mockEnroll,
    loading: false,
  };

  beforeEach(() => {
    vi.clearAllMocks();
    (useCourse as Mock).mockReturnValue(defaultCourse);
    (useUnit as Mock).mockReturnValue(defaultUnit);
    (useEnrollment as Mock).mockReturnValue(defaultEnrollment);
  });

  const renderComponent = (props = {}) =>
    render(
      <BrowserRouter>
        <CoursesCard id="course-1" title="Curso Teste" hours={10} icon="icon.png" {...props} />
      </BrowserRouter>
    );

  it("deve renderizar título e horas", () => {
    renderComponent();
    expect(screen.getByText("Curso Teste")).toBeInTheDocument();
    expect(screen.getByText("10h")).toBeInTheDocument();
  });

  it("deve renderizar a imagem com alt correto", () => {
    renderComponent();
    const img = screen.getByRole("img");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("alt", "Curso Teste");
  });

  it("deve renderizar botão 'Matricular' quando tudo está carregado", () => {
    renderComponent();
    expect(screen.getByRole("button", { name: "Matricular" })).toBeInTheDocument();
  });

  it("deve desabilitar o botão se não houver lessonId", () => {
    (useUnit as Mock).mockReturnValue({ unit: null, loading: false });
    renderComponent();
    const button = screen.getByRole("button");
    expect(button).toBeDisabled();
  });

  it("deve mostrar 'Carregando...' quando está carregando curso ou unidade", () => {
    (useCourse as Mock).mockReturnValue({ course: null, loading: true });
    renderComponent();
    expect(screen.getByRole("button")).toHaveTextContent("Carregando...");
  });

  it("deve mostrar 'Matriculando...' quando está matriculando", () => {
    (useEnrollment as Mock).mockReturnValue({ ...defaultEnrollment, loading: true });
    renderComponent();
    expect(screen.getByRole("button")).toHaveTextContent("Matriculando...");
  });

  it("deve chamar enroll ao clicar no botão quando lessonId existir", () => {
    renderComponent();
    const button = screen.getByRole("button", { name: "Matricular" });
    fireEvent.click(button);
    expect(mockEnroll).toHaveBeenCalledWith("course-1", "lesson-1");
  });
});
