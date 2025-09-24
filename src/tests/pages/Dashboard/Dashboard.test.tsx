import { render, screen } from "@testing-library/react";
import { describe, it, beforeEach, vi, expect } from "vitest";
import { Dashboard } from "@/pages/Dashboard";
import { MemoryRouter } from "react-router-dom";
import { AuthContext } from "@/contexts/AuthContext";

vi.mock("@/hooks/useEvents", () => ({
  useEvents: () => ({
    events: [
      {
        id: "1",
        title: "Evento 1",
        location: "Local 1",
        eventDate: "2025-09-15",
        description: "Descrição 1",
        image: "",
        createdAt: "2025-09-01",
        link: "#",
      },
    ],
    loading: false,
    error: null,
  }),
}));

describe("Dashboard", () => {
  const authValue = {
    loggedInUser: {
      user: {
        id: "1",
        name: "Test User",
        email: "test@example.com",
        image: "https://example.com/avatar.png",
        cpf: "00000000000",
        phoneNumber: "0000000000",
        birthDate: "2000-01-01",
        role: "user",
        plan: "basic",
        createdAt: new Date("2023-01-01T00:00:00Z"),
      },
      token: "fake-token-123",
    },
    loading: false,
    setLoggedInUser: vi.fn(),
    fetchUser: vi.fn(),
  };

  beforeEach(() => {
    render(
      <AuthContext.Provider value={authValue}>
        <MemoryRouter>
          <Dashboard />
        </MemoryRouter>
      </AuthContext.Provider>
    );
  });

  it("Deve conter o componente Sidebar", () => {
    const sidebar = document.querySelector("div.shadow-md.fixed.h-full");
    expect(sidebar).toBeTruthy();
  });

  it("Deve conter a barra de busca", () => {
    const inputs = screen.getAllByRole("textbox");
    expect(inputs.length).toBeGreaterThan(0);
  });

  it("Deve mostrar título 'Desempenho nas Trilhas'", () => {
    expect(screen.getByText("Desempenho nas Trilhas")).toBeInTheDocument();
  });

  it("Deve mostrar título 'Missão diária'", () => {
    expect(screen.getByText("Missão diária")).toBeInTheDocument();
  });

  it("Deve mostrar título 'Próximos Eventos'", () => {
    expect(screen.getByText("Próximos Eventos")).toBeInTheDocument();
  });

  it("Deve aplicar imagem de fundo", () => {
    const container = document.querySelector("div.min-h-screen.flex.bg-cover.bg-center") as HTMLElement | null;
    expect(container).not.toBeNull();
    if (container) {
      expect(container.style.backgroundImage).toContain("particles-bg");
    }
  });
});
