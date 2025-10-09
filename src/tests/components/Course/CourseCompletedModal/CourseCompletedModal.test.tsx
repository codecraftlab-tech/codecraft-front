import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, vi, expect, beforeEach } from "vitest";
import { CourseCompletedModal } from "@/components/Course/CourseCompletedModal";

const mockNavigate = vi.fn();
vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react-router-dom")>();
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe("CourseCompletedModal", () => {
  const baseProps = {
    isOpen: true,
    onClose: vi.fn(),
    courseId: "xyz-789",
    courseName: "Java para Iniciantes",
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("não deve renderizar nada se isOpen for false", () => {
    render(<CourseCompletedModal {...baseProps} isOpen={false} />);
    expect(screen.queryByText(/Você já concluiu o curso/i)).not.toBeInTheDocument();
  });

  it("deve renderizar o conteúdo corretamente quando isOpen for true", () => {
    render(<CourseCompletedModal {...baseProps} />);
    expect(screen.getByText(/Você já concluiu o curso "Java para Iniciantes"!/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Ir para o Curso" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Cancelar" })).toBeInTheDocument();
  });

  it("deve chamar onClose ao clicar no botão 'Cancelar'", () => {
    render(<CourseCompletedModal {...baseProps} />);
    const cancelButton = screen.getByRole("button", { name: "Cancelar" });
    fireEvent.click(cancelButton);
    expect(baseProps.onClose).toHaveBeenCalledTimes(1);
  });

  it("deve chamar onClose ao clicar no fundo (overlay)", () => {
    const { container } = render(<CourseCompletedModal {...baseProps} />);
    const overlay = container.querySelector(".bg-black\\/60");

    expect(overlay).toBeInTheDocument();
    if (overlay) {
      fireEvent.click(overlay);
    }

    expect(baseProps.onClose).toHaveBeenCalledTimes(1);
  });

  it("deve chamar onClose e navigate corretamente ao clicar em 'Ir para o Curso'", () => {
    render(<CourseCompletedModal {...baseProps} />);
    const goToCourseButton = screen.getByRole("button", { name: "Ir para o Curso" });
    fireEvent.click(goToCourseButton);

    expect(baseProps.onClose).toHaveBeenCalledTimes(1);
    expect(mockNavigate).toHaveBeenCalledWith(`/course/${baseProps.courseId}`);
  });
});
