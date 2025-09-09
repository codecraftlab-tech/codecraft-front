import { fireEvent, render, screen } from "@testing-library/react";
import { describe, it, vi, expect, beforeEach } from "vitest";
import { ExitConfirmModal } from "@/components/Leveling/ExitConfirmModal";

describe("ExitConfirmModal", () => {
  let onCloseMock: any;
  let historyBackMock: any;

  beforeEach(() => {
    onCloseMock = vi.fn();
    historyBackMock = vi.fn();
    vi.spyOn(window.history, "back").mockImplementation(historyBackMock);
  });

  it("Não deve renderizar quando isOpen = false", () => {
    render(<ExitConfirmModal isOpen={false} onClose={onCloseMock} />);
    expect(screen.queryByText(/Tem certeza que deseja sair/i)).toBeNull();
  });

  it("Deve renderizar corretamente quando isOpen = true", () => {
    render(<ExitConfirmModal isOpen={true} onClose={onCloseMock} />);
    expect(screen.getByText(/Se sair agora, você perderá seu progresso!/i)).toBeInTheDocument();
    expect(screen.getByText(/Tem certeza que deseja sair/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Sair/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Cancelar/i })).toBeInTheDocument();
  });

  it("Deve chamar window.history.back ao clicar em Sair", () => {
    render(<ExitConfirmModal isOpen={true} onClose={onCloseMock} />);
    const exitButton = screen.getByRole("button", { name: /Sair/i });
    fireEvent.click(exitButton);
    expect(historyBackMock).toHaveBeenCalled();
  });

  it("Deve chamar onClose ao clicar em Cancelar", () => {
    render(<ExitConfirmModal isOpen={true} onClose={onCloseMock} />);
    const cancelButton = screen.getByRole("button", { name: /Cancelar/i });
    fireEvent.click(cancelButton);
    expect(onCloseMock).toHaveBeenCalled();
  });
});
