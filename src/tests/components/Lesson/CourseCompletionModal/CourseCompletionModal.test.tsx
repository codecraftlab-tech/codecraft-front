import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, vi, expect, beforeEach } from "vitest";
import { CourseCompletionModal } from "@/components/Lesson/CourseCompletionModal";

const mockNavigate = vi.fn();
vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react-router-dom")>();
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe("CourseCompletionModal", () => {
  const baseProps = {
    isOpen: true,
    courseName: "Curso de Teste",
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("não deve renderizar nada se isOpen for false", () => {
    render(<CourseCompletionModal {...baseProps} isOpen={false} />);
    expect(screen.queryByText(/Parabéns!/i)).not.toBeInTheDocument();
  });

  it("deve renderizar o conteúdo corretamente quando isOpen for true", () => {
    render(<CourseCompletionModal {...baseProps} />);

    expect(screen.getByText("Parabéns!")).toBeInTheDocument();
    expect(screen.getByText(`Você concluiu o curso "${baseProps.courseName}"!`)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Ver Minhas Trilhas" })).toBeInTheDocument();
  });

  it("deve chamar a função navigate ao clicar no botão 'Ver Minhas Trilhas'", () => {
    render(<CourseCompletionModal {...baseProps} />);

    const navigateButton = screen.getByRole("button", { name: "Ver Minhas Trilhas" });
    fireEvent.click(navigateButton);

    expect(mockNavigate).toHaveBeenCalledTimes(1);
    expect(mockNavigate).toHaveBeenCalledWith("/your-tracks");
  });
});
