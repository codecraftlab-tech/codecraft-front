import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, beforeEach, vi } from "vitest";
import { Profile } from "@/pages/Profile";
import { MemoryRouter } from "react-router-dom";
import { AuthContext } from "@/contexts/AuthContext";

vi.mock("@/components/common/Sidebar/Sidebar", () => ({
  Sidebar: () => <div data-testid="sidebar" />,
}));

vi.mock("@/components/common/SearchBar", () => ({
  SearchBar: () => <input data-testid="searchbar" />,
}));

vi.mock("@/components/Profile/Achievements", () => ({
  Achievement: () => <div data-testid="achievements" />,
}));

vi.mock("@/components/Profile/UserData", () => ({
  UserData: () => <div data-testid="userdata" />,
}));

vi.mock("@/components/Profile/Certificates", () => ({
  Certificates: () => <div data-testid="certificates" />,
}));

vi.mock("@/components/Profile/Config", () => ({
  Config: () => <div data-testid="config" />,
}));

vi.mock("@/services/api", () => ({
  api: {
    get: vi.fn(() =>
      Promise.resolve({
        data: {
          id: "1",
          username: "usuario",
          name: "Usuário Teste",
          email: "teste@email.com",
          cpf: "123.456.789-00",
          phoneNumber: "999999999",
          birthDate: "2000-01-01",
        },
      })
    ),
  },
}));

const mockSetLoggedInUser = vi.fn();

describe("Profile", () => {
  beforeEach(async () => {
    localStorage.setItem(
      "loggedInUser",
      JSON.stringify({
        token: "fake-token",
        user: {
          id: "1",
          username: "usuario",
          name: "Usuário Teste",
          email: "teste@email.com",
          cpf: "123.456.789-00",
          phoneNumber: "999999999",
          birthDate: "2000-01-01",
        },
      })
    );

    render(
      <AuthContext.Provider value={{ loggedInUser: null, setLoggedInUser: mockSetLoggedInUser, loading: false, fetchUser: async () => {} }}>
        <MemoryRouter>
          <Profile />
        </MemoryRouter>
      </AuthContext.Provider>
    );

    await waitFor(() => {
      expect(screen.getByTestId("sidebar")).toBeInTheDocument();
    });
  });

  it("Deve renderizar a sidebar", () => {
    expect(screen.getByTestId("sidebar")).toBeInTheDocument();
  });

  it("Deve renderizar a barra de busca", () => {
    expect(screen.getByTestId("searchbar")).toBeInTheDocument();
  });

  it("Deve mostrar o componente de dados do usuário", () => {
    expect(screen.getByTestId("userdata")).toBeInTheDocument();
  });

  it("Deve mostrar conquistas inicialmente", () => {
    expect(screen.getByTestId("achievements")).toBeInTheDocument();
  });

  it("Deve mudar para certificados ao clicar no botão", async () => {
    const buttons = screen.getAllByRole("button");
    fireEvent.click(buttons[1]);
    await waitFor(() => {
      expect(screen.getByTestId("certificates")).toBeInTheDocument();
    });
  });

  it("Deve mudar para configurações ao clicar no botão", async () => {
    const buttons = screen.getAllByRole("button");
    fireEvent.click(buttons[2]);
    await waitFor(() => {
      expect(screen.getByTestId("config")).toBeInTheDocument();
    });
  });

  it("Deve aplicar imagem de fundo no container principal", () => {
    const main = document.querySelector("div.min-h-screen.flex.bg-cover.bg-center") as HTMLElement;
    const computedStyle = getComputedStyle(main);
    expect(computedStyle.backgroundImage).toMatch(/url\(.+\)/);
  });
});
