import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { TestFinishedModal } from "@/components/Leveling/TestFinishedModal";

describe("TestFinishedModal", () => {
  const courseId = "1234";
  const finalLevel = 2;

  it("não deve renderizar o modal quando isOpen for false", () => {
    render(
      <MemoryRouter>
        <TestFinishedModal isOpen={false} courseId={courseId} finalLevel={finalLevel} />
      </MemoryRouter>
    );
    expect(screen.queryByText(/Você desbloqueou o nível/i)).not.toBeInTheDocument();
  });

  it("deve renderizar o modal com as informações corretas quando isOpen for true", () => {
    render(
      <MemoryRouter>
        <TestFinishedModal isOpen={true} courseId={courseId} finalLevel={finalLevel} />
      </MemoryRouter>
    );

    expect(screen.getByText(`Você desbloqueou o nível ${finalLevel}!`)).toBeInTheDocument();
    expect(screen.getByText(/Preparamos uma trilha personalizada/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Começar Jornada/i })).toHaveAttribute("href", `/course/${courseId}?level=${finalLevel}`);

    const image = screen.getByAltText("cabeça camaleão");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src");
  });
});
