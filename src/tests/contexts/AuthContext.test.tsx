import { describe, it, vi, expect, beforeEach, afterEach } from "vitest";
import { render } from "@testing-library/react";
import { AuthContextComponent, AuthContext } from "@/contexts/AuthContext";
import { LoggedInUser } from "@/interfaces/LoggedInUser";

describe("AuthContextComponent", () => {
  let receivedUser: LoggedInUser | null;

  function renderWithConsumer() {
    render(
      <AuthContextComponent>
        <AuthContext.Consumer>
          {({ loggedInUser }) => {
            receivedUser = loggedInUser;
            return null;
          }}
        </AuthContext.Consumer>
      </AuthContextComponent>
    );
  }

  beforeEach(() => {
    localStorage.clear();
    receivedUser = null;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  function normalizeUserDates(user: LoggedInUser | null): LoggedInUser | null {
    if (!user) return null;
    return {
      ...user,
      user: {
        ...user.user,
        createdAt: user.user.createdAt && !(user.user.createdAt instanceof Date) ? new Date(user.user.createdAt) : user.user.createdAt,
      },
    };
  }

  it("Deve iniciar com loggedInUser como null se não houver dados no localStorage", () => {
    renderWithConsumer();
    expect(receivedUser).toBe(null);
  });

  it("Deve setar o loggedInUser corretamente se localStorage tiver dados válidos", () => {
    const mockUser: LoggedInUser = {
      token: "abc123",
      user: {
        id: "1",
        email: "teste@email.com",
        name: "Nome do Usuário",
        cpf: "123.456.789-00",
        phoneNumber: "11999999999",
        birthDate: "2000-01-01",
        role: "user",
        plan: "basic",
        createdAt: new Date("2023-01-01T00:00:00Z"),
        image: "https://example.com/avatar.png",
      },
    };
    localStorage.setItem("loggedInUser", JSON.stringify(mockUser));

    renderWithConsumer();
    expect(normalizeUserDates(receivedUser)).toEqual(mockUser);
  });

  it("Deve setar loggedInUser como null se localStorage tiver JSON inválido", () => {
    const consoleWarn = vi.spyOn(console, "warn").mockImplementation(() => {});
    localStorage.setItem("loggedInUser", "{ inválido json");

    renderWithConsumer();
    expect(receivedUser).toBe(null);
    expect(consoleWarn).toHaveBeenCalledWith("Erro ao fazer parse do usuário armazenado.");
  });
});
