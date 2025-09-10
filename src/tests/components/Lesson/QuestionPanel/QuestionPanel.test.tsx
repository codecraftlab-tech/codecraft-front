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

  it("exibe Loading quando estiver carregando", async () => {
    mockUseQuestions.mockReturnValue({ questions: [], loading: true });
    render(<QuestionPanel questionIds={["q1"]} />);
    expect(screen.getByLabelText("Carregando")).toBeInTheDocument();
  });

  it("exibe mensagem quando não houver questões", async () => {
    mockUseQuestions.mockReturnValue({ questions: [], loading: false });
    render(<QuestionPanel questionIds={["q1"]} />);
    expect(await screen.findByText("Nenhuma questão disponível.")).toBeInTheDocument();
  });

  it("renderiza as questões e respostas corretamente", async () => {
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
    expect(await screen.findByText("Pergunta 1?")).toBeInTheDocument();
    expect(await screen.findByText("A) Resposta 1")).toBeInTheDocument();
  });

  it("chama toast.success e onQuestionSelect ao selecionar resposta correta", async () => {
    const successMock = vi.fn();
    (toast.success as Mock) = successMock;
    const onQuestionSelect = vi.fn();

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

    render(<QuestionPanel questionIds={["q1"]} onQuestionSelect={onQuestionSelect} />);
    fireEvent.click(await screen.findByText("A) Correta"));
    expect(successMock).toHaveBeenCalledWith("Resposta correta!");
    expect(onQuestionSelect).toHaveBeenCalledWith("q1");
  });

  it("chama toast.error ao selecionar resposta incorreta", async () => {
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
    fireEvent.click(await screen.findByText("B) Incorreta"));
    expect(errorMock).toHaveBeenCalledWith("Resposta incorreta.");
  });

  it("não permite selecionar mais de uma resposta por questão", async () => {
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
    fireEvent.click(await screen.findByText("B) Incorreta"));
    fireEvent.click(await screen.findByText("A) Correta"));

    expect(errorMock).toHaveBeenCalledTimes(1);
    expect(toast.success).not.toHaveBeenCalled();
  });
});
