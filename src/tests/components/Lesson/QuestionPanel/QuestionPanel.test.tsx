import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, vi, beforeEach, Mock, expect } from "vitest";
import { QuestionPanel } from "@/components/Lesson/QuestionPanel";
import { useQuestions } from "@/hooks/useQuestions";
import toast from "react-hot-toast";

vi.mock("@/hooks/useQuestions");
vi.mock("react-hot-toast");

const mockUseQuestions = useQuestions as unknown as Mock;

describe("QuestionPanel", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("exibe Loading quando estiver carregando", () => {
    mockUseQuestions.mockReturnValue({ questions: [], loading: true });
    render(<QuestionPanel questionIds={["q1"]} />);
    expect(screen.getByLabelText("Carregando")).toBeInTheDocument();
  });

  it("exibe mensagem quando não houver questões", () => {
    mockUseQuestions.mockReturnValue({ questions: [], loading: false });
    render(<QuestionPanel questionIds={["q1"]} />);
    expect(screen.getByText("Nenhuma questão disponível.")).toBeInTheDocument();
  });

  it("renderiza as questões e respostas corretamente", () => {
    mockUseQuestions.mockReturnValue({
      questions: [
        {
          id: "q1",
          statement: "Pergunta 1?",
          answersPage: { content: [{ id: "a1", content: "Resposta 1", isCorrect: true }] },
        },
      ],
      loading: false,
    });

    render(<QuestionPanel questionIds={["q1"]} />);
    expect(screen.getByText("Pergunta 1?")).toBeInTheDocument();
    expect(screen.getByText("Resposta 1")).toBeInTheDocument();
  });

  it("chama toast.success ao selecionar resposta correta", () => {
    const successMock = vi.fn();
    (toast.success as Mock) = successMock;

    mockUseQuestions.mockReturnValue({
      questions: [
        {
          id: "q1",
          statement: "Pergunta 1?",
          answersPage: {
            content: [
              { id: "a1", content: "Correta", isCorrect: true },
              { id: "a2", content: "Incorreta", isCorrect: false },
            ],
          },
        },
      ],
      loading: false,
    });

    render(<QuestionPanel questionIds={["q1"]} />);
    fireEvent.click(screen.getByText("Correta"));
    expect(successMock).toHaveBeenCalled();
  });

  it("chama toast.error ao selecionar resposta incorreta", () => {
    const errorMock = vi.fn();
    (toast.error as Mock) = errorMock;

    mockUseQuestions.mockReturnValue({
      questions: [
        {
          id: "q1",
          statement: "Pergunta 1?",
          answersPage: {
            content: [
              { id: "a1", content: "Correta", isCorrect: true },
              { id: "a2", content: "Incorreta", isCorrect: false },
            ],
          },
        },
      ],
      loading: false,
    });

    render(<QuestionPanel questionIds={["q1"]} />);
    fireEvent.click(screen.getByText("Incorreta"));
    expect(errorMock).toHaveBeenCalled();
  });
});
