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
        username: "usuarioteste",
        name: "Nome do Usuário",
        cpf: "123.456.789-00",
        phoneNumber: "11999999999",
        dateOfBirth: "2000-01-01",
      },
    };
    localStorage.setItem("loggedInUser", JSON.stringify(mockUser));

    renderWithConsumer();
    expect(receivedUser).toEqual(mockUser);
  });

  it("Deve setar loggedInUser como null se localStorage tiver JSON inválido", () => {
    const consoleWarn = vi.spyOn(console, "warn").mockImplementation(() => {});
    localStorage.setItem("loggedInUser", "{ inválido json");

    renderWithConsumer();
    expect(receivedUser).toBe(null);
    expect(consoleWarn).toHaveBeenCalledWith("Erro ao fazer parse do usuário armazenado.");
  });
});
