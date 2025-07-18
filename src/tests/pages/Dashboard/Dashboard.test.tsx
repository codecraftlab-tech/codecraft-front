import { render, screen } from "@testing-library/react";
import { describe, it, vi, expect, beforeEach } from "vitest";
import { Dashboard } from "@/pages/Dashboard";
import { MemoryRouter } from "react-router-dom";
import * as useUserHook from "@/hooks/useUser";

describe("Dashboard", () => {
  beforeEach(() => {
    vi.spyOn(useUserHook, "useUser").mockReturnValue({
      user: {
        id: "1",
        name: "Test User",
        email: "test@example.com",
        cpf: "00000000000",
        phoneNumber: "0000000000",
        birthDate: "2000-01-01",
        role: "user",
        plan: "basic",
        createdAt: new Date("2023-01-01T00:00:00Z"),
        image: "https://example.com/avatar.png",
      },
      loading: false,
      setUser: vi.fn(),
      setLoading: vi.fn(),
      error: null,
      fetchUser: vi.fn().mockResolvedValue(undefined),
      updateUser: vi.fn().mockResolvedValue(undefined),
      updateProfilePicture: vi.fn().mockResolvedValue(undefined),
    });

    render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Dashboard />
      </MemoryRouter>
    );
  });

  it("Deve conter o componente Sidebar", () => {
    const sidebar = document.querySelector("div.shadow-md.fixed.h-full");
    expect(sidebar).toBeTruthy();
  });

  it("Deve conter a barra de busca", () => {
    const inputs = screen.getAllByRole("textbox");
    expect(inputs.length).toBeGreaterThan(0);

    expect(inputs[0]).toHaveClass("w-full");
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
      expect(container.style.backgroundImage).toBeTruthy();
    }
  });
});
