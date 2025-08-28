import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, Mock, vi } from "vitest";
import { useLesson } from "@/hooks/useLesson";
import { LessonPanel } from "@/components/Lesson/LessonPanel";

vi.mock("@/components/Lesson/LessonContent", () => ({
  LessonContent: ({ lessonId }: { lessonId: string }) => <div data-testid="lesson-content">Lesson {lessonId}</div>,
}));

vi.mock("@/components/Lesson/QuestionPanel", () => ({
  QuestionPanel: ({ questionIds }: { questionIds: string[] }) => <div data-testid="question-panel">Questions: {questionIds.join(",")}</div>,
}));

vi.mock("@/hooks/useLesson");

const mockUseLesson = useLesson as unknown as Mock;

describe("LessonPanel", () => {
  const defaultProps = {
    lessonId: "1",
    onPrevLesson: vi.fn(),
    onNextLesson: vi.fn(),
    disablePrev: false,
    disableNext: false,
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("deve exibir Loading quando estiver carregando", () => {
    mockUseLesson.mockReturnValue({ lesson: null, loading: true, error: null });

    render(<LessonPanel {...defaultProps} />);
    expect(screen.getByLabelText("Carregando")).toBeInTheDocument();
  });

  it("deve exibir mensagem de erro quando houver erro", () => {
    mockUseLesson.mockReturnValue({ lesson: null, loading: false, error: "Erro ao carregar" });

    render(<LessonPanel {...defaultProps} />);
    expect(screen.getByText("Erro ao carregar")).toBeInTheDocument();
  });

  it("deve exibir mensagem 'Lição não encontrada' quando não houver lesson", () => {
    mockUseLesson.mockReturnValue({ lesson: null, loading: false, error: null });

    render(<LessonPanel {...defaultProps} />);
    expect(screen.getByText("Lição não encontrada.")).toBeInTheDocument();
  });

  it("deve renderizar LessonContent quando lesson válido não tiver perguntas", async () => {
    mockUseLesson.mockReturnValue({
      lesson: { id: "1", questionsPage: { content: [] } },
      loading: false,
      error: null,
    });

    render(<LessonPanel {...defaultProps} />);
    expect(await screen.findByTestId("lesson-content")).toHaveTextContent("Lesson 1");
  });

  it("deve renderizar QuestionPanel após clicar em próximo quando houver perguntas", async () => {
    mockUseLesson.mockReturnValue({
      lesson: { id: "1", questionsPage: { content: [{ id: "q1" }, { id: "q2" }] } },
      loading: false,
      error: null,
    });

    render(<LessonPanel {...defaultProps} />);

    const nextBtn = screen.getAllByTestId("app-button")[1];
    fireEvent.click(nextBtn);

    await waitFor(() => {
      expect(screen.getByTestId("question-panel")).toBeInTheDocument();
    });
  });

  it("deve chamar onPrevLesson ao clicar em voltar no primeiro slide", () => {
    mockUseLesson.mockReturnValue({
      lesson: { id: "1", questionsPage: { content: [] } },
      loading: false,
      error: null,
    });

    render(<LessonPanel {...defaultProps} />);
    const prevBtn = screen.getAllByTestId("app-button")[0];
    fireEvent.click(prevBtn);
    expect(defaultProps.onPrevLesson).toHaveBeenCalled();
  });

  it("deve chamar onNextLesson ao clicar em próximo no último slide", () => {
    mockUseLesson.mockReturnValue({
      lesson: { id: "1", questionsPage: { content: [] } },
      loading: false,
      error: null,
    });

    render(<LessonPanel {...defaultProps} />);
    const nextBtn = screen.getAllByTestId("app-button")[1];
    fireEvent.click(nextBtn);
    expect(defaultProps.onNextLesson).toHaveBeenCalled();
  });
});
