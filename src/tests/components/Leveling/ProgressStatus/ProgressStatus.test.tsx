import { ProgressStatus } from "@/components/Leveling/ProgressStatus";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";

describe("ProgressStatus", () => {
  it("renderiza ícones e valores corretos", () => {
    render(<ProgressStatus correctCount={0} totalCorrects={10} lives={1} />);
    expect(screen.getByAltText("Check")).toBeInTheDocument();
    expect(screen.getByText("0")).toBeInTheDocument();
    expect(screen.getByAltText("Coração")).toBeInTheDocument();
    expect(screen.getByText("x1")).toBeInTheDocument();
  });

  it("calcula largura da barra de progresso corretamente", () => {
    const { container } = render(<ProgressStatus correctCount={5} totalCorrects={10} lives={2} />);
    const progressBar = container.querySelector("div[style*='width']") as HTMLDivElement;
    expect(progressBar).not.toBeNull();
    expect(progressBar.style.width).toBe("50%");
  });

  it("mostra 100% de progresso quando correctCount = totalCorrects", () => {
    const { container } = render(<ProgressStatus correctCount={10} totalCorrects={10} lives={1} />);
    const progressBar = container.querySelector("div[style*='width']") as HTMLDivElement;
    expect(progressBar).not.toBeNull();
    expect(progressBar.style.width).toBe("100%");
  });

  it("mostra 0% de progresso quando correctCount = 0", () => {
    const { container } = render(<ProgressStatus correctCount={0} totalCorrects={10} lives={5} />);
    const progressBar = container.querySelector("div[style*='width']") as HTMLDivElement;
    expect(progressBar).not.toBeNull();
    expect(progressBar.style.width).toBe("0%");
  });
});
