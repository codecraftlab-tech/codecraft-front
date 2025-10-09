import { render, screen } from "@testing-library/react";
import { describe, it, vi, expect, Mock } from "vitest";
import { DailyLogin } from "@/components/Dashboard/DailyLogin";
import { useAccessStreak } from "@/hooks/useAccessStreak";

vi.mock("@/hooks/useAccessStreak");

const mockUseAccessStreak = useAccessStreak as Mock;

describe("DailyLogin Component", () => {
  it("deve exibir o componente de Loading enquanto os dados são carregados", () => {
    mockUseAccessStreak.mockReturnValue({ loading: true });

    render(<DailyLogin />);
    expect(screen.getByLabelText("Carregando")).toBeInTheDocument();
  });

  it("deve exibir uma mensagem de erro se a busca falhar", () => {
    const errorMessage = "Falha ao buscar dados";
    mockUseAccessStreak.mockReturnValue({ error: errorMessage, loading: false });

    render(<DailyLogin />);
    expect(screen.getByText(errorMessage)).toBeInTheDocument();
  });

  it("deve renderizar o título e as imagens principais", () => {
    mockUseAccessStreak.mockReturnValue({ streakCount: 0, loading: false, error: null });

    render(<DailyLogin />);
    expect(screen.getByText("Login diário")).toBeInTheDocument();
    expect(screen.getByAltText("Baú com camaleão")).toBeInTheDocument();
  });

  it("deve renderizar 2 moedas ativas e 2 inativas se streakCount for 2", () => {
    mockUseAccessStreak.mockReturnValue({ streakCount: 2, loading: false, error: null });

    render(<DailyLogin />);

    const collectedCoins = screen.getAllByAltText(/Moeda do CodeCraft coletada/i);
    const pendingCoins = screen.getAllByAltText(/Moeda do CodeCraft pendente/i);

    expect(collectedCoins).toHaveLength(2);
    expect(pendingCoins).toHaveLength(2);
    expect(pendingCoins[0]).toHaveClass("opacity-40 grayscale");
    expect(collectedCoins[0]).not.toHaveClass("opacity-40 grayscale");
  });

  it("deve renderizar todas as 4 moedas como pendentes se streakCount for 0", () => {
    mockUseAccessStreak.mockReturnValue({ streakCount: 0, loading: false, error: null });

    render(<DailyLogin />);

    const pendingCoins = screen.getAllByAltText(/Moeda do CodeCraft pendente/i);
    expect(pendingCoins).toHaveLength(4);
    expect(screen.queryByAltText(/Moeda do CodeCraft coletada/i)).not.toBeInTheDocument();
  });

  it("deve renderizar todas as 4 moedas como coletadas se streakCount for 4 ou mais", () => {
    mockUseAccessStreak.mockReturnValue({ streakCount: 5, loading: false, error: null });

    render(<DailyLogin />);

    const collectedCoins = screen.getAllByAltText(/Moeda do CodeCraft coletada/i);
    expect(collectedCoins).toHaveLength(4);
    expect(screen.queryByAltText(/Moeda do CodeCraft pendente/i)).not.toBeInTheDocument();
  });
});
