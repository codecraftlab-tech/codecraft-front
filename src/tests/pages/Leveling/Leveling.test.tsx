import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, vi, beforeEach, expect } from "vitest";
import { useLevelingQuestions } from "@/hooks/useLevelingQuestions";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { Leveling } from "@/pages/Leveling";

vi.mock("@/hooks/useLevelingQuestions");
vi.mock("@/components/Leveling/ProgressStatus", () => ({
  ProgressStatus: () => <div>ProgressStatus</div>,
}));
vi.mock("@/components/Leveling/TestFinishedModal", () => ({
  TestFinishedModal: () => <div>TestFinishedModal</div>,
}));
vi.mock("@/components/Leveling/QuestionSection", () => ({
  QuestionSection: () => <div>QuestionSection</div>,
}));
vi.mock("@/components/Leveling/ExitConfirmModal", () => ({
  ExitConfirmModal: ({ isOpen }: { isOpen: boolean }) => (isOpen ? <div>ExitConfirmModal</div> : null),
}));
vi.mock("@/components/common/Loading", () => ({
  Loading: () => <div>Loading</div>,
}));

describe("Leveling", () => {
  const mockQuestion = { statament: "Pergunta teste", alternatives: [] };
  let fetchQuestionMock: any;

  beforeEach(() => {
    fetchQuestionMock = vi.fn();

    (useLevelingQuestions as any).mockReturnValue({
      question: mockQuestion,
      loading: false,
      error: null,
      fetchQuestion: fetchQuestionMock,
    });

    render(
      <MemoryRouter initialEntries={["/leveling/123"]}>
        <Routes>
          <Route path="/leveling/:id" element={<Leveling />} />
        </Routes>
      </MemoryRouter>
    );
  });

  it("deve renderizar a página com elementos principais", () => {
    expect(screen.getByText("Teste de Nivelamento")).toBeInTheDocument();
    expect(screen.getByText("ProgressStatus")).toBeInTheDocument();
    expect(screen.getByText("QuestionSection")).toBeInTheDocument();
    expect(screen.getByText("TestFinishedModal")).toBeInTheDocument();
  });

  it("deve abrir ExitConfirmModal ao clicar na seta", () => {
    const { container } = render(
      <MemoryRouter initialEntries={["/leveling/123"]}>
        <Routes>
          <Route path="/leveling/:id" element={<Leveling />} />
        </Routes>
      </MemoryRouter>
    );

    const arrow = container.querySelector(".rotate-\\[\\-90deg\\]");
    expect(arrow).not.toBeNull();

    fireEvent.click(arrow!);

    expect(screen.getByText("ExitConfirmModal")).toBeInTheDocument();
  });

  it("deve mostrar mensagem de erro se o hook retornar error", () => {
    (useLevelingQuestions as any).mockReturnValueOnce({
      question: null,
      loading: false,
      error: "Erro ao carregar questão",
      fetchQuestion: fetchQuestionMock,
    });

    render(
      <MemoryRouter initialEntries={["/leveling/123"]}>
        <Routes>
          <Route path="/leveling/:id" element={<Leveling />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText("Erro ao carregar questão")).toBeInTheDocument();
  });

  it("deve mostrar Loading quando loading for true", () => {
    (useLevelingQuestions as any).mockReturnValueOnce({
      question: null,
      loading: true,
      error: null,
      fetchQuestion: fetchQuestionMock,
    });

    render(
      <MemoryRouter initialEntries={["/leveling/123"]}>
        <Routes>
          <Route path="/leveling/:id" element={<Leveling />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText("Loading")).toBeInTheDocument();
  });
});
