import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { QuestionSection } from "@/components/Leveling/QuestionSection";

describe("QuestionSection", () => {
  let mockQuestion: any;
  let onAnswerMock: (altId: string, isCorrect: boolean) => void;

  beforeEach(() => {
    onAnswerMock = vi.fn();
    mockQuestion = {
      statament: "Qual é a capital da França?",
      alternatives: [
        { id: "1", text: "Paris", isCorrect: true },
        { id: "2", text: "Londres", isCorrect: false },
        { id: "3", text: "Roma", isCorrect: false },
        { id: "4", text: "Berlim", isCorrect: false },
      ],
      isActive: true,
      level: 1,
    };
  });

  it("Deve renderizar a pergunta e alternativas", () => {
    render(<QuestionSection question={mockQuestion} selectedAnswerId={null} onAnswer={onAnswerMock} />);

    expect(screen.getByText(/Qual é a capital da França\?/i)).toBeInTheDocument();
    mockQuestion.alternatives.forEach((alt: { id: string; text: string; isCorrect: boolean }) => {
      expect(screen.getByText(new RegExp(alt.text, "i"))).toBeInTheDocument();
    });
  });

  it("Chama onAnswer ao clicar numa alternativa se nenhuma estiver selecionada", () => {
    render(<QuestionSection question={mockQuestion} selectedAnswerId={null} onAnswer={onAnswerMock} />);

    fireEvent.click(screen.getByText(/Paris/i));
    expect(onAnswerMock).toHaveBeenCalledWith("1", true);
  });

  it("Não chama onAnswer se já houver uma alternativa selecionada", () => {
    render(<QuestionSection question={mockQuestion} selectedAnswerId="1" onAnswer={onAnswerMock} />);

    fireEvent.click(screen.getByText(/Londres/i));
    expect(onAnswerMock).not.toHaveBeenCalled();
  });

  it("Aplica a classe correta para alternativa correta selecionada", () => {
    render(<QuestionSection question={mockQuestion} selectedAnswerId="1" onAnswer={onAnswerMock} />);
    const correctAlt = screen.getByText(/Paris/i).parentElement!;
    expect(correctAlt.className).toContain("bg-[#9CD941]");
  });

  it("Aplica a classe correta para alternativa incorreta selecionada", () => {
    render(<QuestionSection question={mockQuestion} selectedAnswerId="2" onAnswer={onAnswerMock} />);
    const wrongAlt = screen.getByText(/Londres/i).parentElement!;
    expect(wrongAlt.className).toContain("bg-[#EF9A9A]");
  });
});
