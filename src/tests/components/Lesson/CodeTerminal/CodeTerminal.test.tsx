import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { RunCodeResponse } from "@/interfaces/RunCodeResponse";
import { CodeTerminal } from "@/components/Lesson/CodeTerminal";

describe("CodeTerminal", () => {
  const baseResult: RunCodeResponse = {
    terminalOutput: "Linha 1\nLinha 2",
    isCorrect: true,
    tip: "Revise o loop for",
  };

  const renderComponent = (result: RunCodeResponse) => render(<CodeTerminal result={result} />);

  it("deve renderizar as linhas do terminalOutput separadas", () => {
    renderComponent(baseResult);
    expect(screen.getByText("Linha 1")).toBeInTheDocument();
    expect(screen.getByText("Linha 2")).toBeInTheDocument();
  });

  it("deve exibir 'Correto ✅' quando isCorrect for true", () => {
    renderComponent({ ...baseResult, isCorrect: true });
    expect(screen.getByText(/Correto ✅/)).toBeInTheDocument();
  });

  it("deve exibir 'Incorreto ❌' quando isCorrect for false", () => {
    renderComponent({ ...baseResult, isCorrect: false });
    expect(screen.getByText(/Incorreto ❌/)).toBeInTheDocument();
  });

  it("deve exibir a dica quando tip for fornecida", () => {
    renderComponent(baseResult);
    expect(screen.getByText(/Dica: Revise o loop for/)).toBeInTheDocument();
  });

  it("não deve exibir dica quando tip não for fornecida", () => {
    renderComponent({ ...baseResult, tip: "" });
    expect(screen.queryByText(/Dica:/)).not.toBeInTheDocument();
  });
});
