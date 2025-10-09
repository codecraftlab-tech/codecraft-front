import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach, Mock } from "vitest";
import { QuestionPanel } from "@/components/Lesson/QuestionPanel";
import { useQuestions } from "@/hooks/useQuestions";
import toast from "react-hot-toast";

vi.mock("@/hooks/useQuestions");
vi.mock("react-hot-toast");

const mockUseQuestions = useQuestions as unknown as Mock;

const mockQuestions = [
  {
    id: "q1",
    statement: "Pergunta de Teste?",
    answersPage: {
      content: [
        { id: "a1", content: "Resposta Correta", isCorrect: true },
        { id: "a2", content: "Resposta Incorreta", isCorrect: false },
      ],
    },
  },
];

describe("QuestionPanel", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    const mockMath = Object.create(global.Math);
    mockMath.random = () => 0.5;
    global.Math = mockMath;
  });

  afterEach(() => {
    global.Math = Object.create(global.Math);
  });

  it("exibe Loading quando estiver carregando", () => {
    mockUseQuestions.mockReturnValue({ questions: [], loading: true });
    render(<QuestionPanel questionIds={["q1"]} />);
    expect(screen.getByLabelText("Carregando")).toBeInTheDocument();
  });

  it("exibe mensagem quando não houver questões", async () => {
    mockUseQuestions.mockReturnValue({ questions: [], loading: false });
    render(<QuestionPanel questionIds={[]} />);
    expect(await screen.findByText("Nenhuma questão disponível.")).toBeInTheDocument();
  });

  it("renderiza as questões e respostas embaralhadas", async () => {
    mockUseQuestions.mockReturnValue({
      questions: mockQuestions,
      loading: false,
    });

    render(<QuestionPanel questionIds={["q1"]} />);
    expect(await screen.findByText("Pergunta de Teste?")).toBeInTheDocument();

    expect(await screen.findByText(/Resposta Correta/)).toBeInTheDocument();
    expect(await screen.findByText(/Resposta Incorreta/)).toBeInTheDocument();
  });

  it("chama toast.success ao selecionar resposta correta", async () => {
    const successMock = vi.fn();
    (toast.success as Mock) = successMock;

    mockUseQuestions.mockReturnValue({
      questions: mockQuestions,
      loading: false,
    });

    render(<QuestionPanel questionIds={["q1"]} />);

    const correctAnswer = await screen.findByText(/Resposta Correta/);
    fireEvent.click(correctAnswer);

    expect(successMock).toHaveBeenCalledWith("Resposta correta!");
  });

  it("chama toast.error ao selecionar resposta incorreta", async () => {
    const errorMock = vi.fn();
    (toast.error as Mock) = errorMock;

    mockUseQuestions.mockReturnValue({
      questions: mockQuestions,
      loading: false,
    });

    render(<QuestionPanel questionIds={["q1"]} />);

    const incorrectAnswer = await screen.findByText(/Resposta Incorreta/);
    fireEvent.click(incorrectAnswer);

    expect(errorMock).toHaveBeenCalledWith("Resposta incorreta.");
  });

  it("não permite selecionar mais de uma resposta por questão", async () => {
    const successMock = vi.fn();
    const errorMock = vi.fn();
    (toast.success as Mock) = successMock;
    (toast.error as Mock) = errorMock;

    mockUseQuestions.mockReturnValue({
      questions: mockQuestions,
      loading: false,
    });

    render(<QuestionPanel questionIds={["q1"]} />);

    const incorrectAnswer = await screen.findByText(/Resposta Incorreta/);
    const correctAnswer = await screen.findByText(/Resposta Correta/);

    fireEvent.click(incorrectAnswer);
    fireEvent.click(correctAnswer);

    expect(errorMock).toHaveBeenCalledTimes(1);
    expect(successMock).not.toHaveBeenCalled();
  });
});
