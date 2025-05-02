import React from "react";
import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { AuthContextComponent, AuthContext } from "@/contexts/AuthContext";
import { LoggedInUser } from "@/interfaces/LoggedInUser";

const mockUser: LoggedInUser = {
  token: "123",
  user: { id: "1", name: "John Doe", email: "john.doe@example.com" },
};

describe("AuthContext", () => {
  const MockComponent = () => {
    const { loggedInUser, setLoggedInUser } = React.useContext(AuthContext);
    return (
      <div>
        <button onClick={() => setLoggedInUser(mockUser)}>Login</button>
        <button onClick={() => setLoggedInUser(null)}>Logout</button>
        <div>{loggedInUser ? loggedInUser.token : "Not logged in"}</div>
      </div>
    );
  };

  beforeEach(() => {
    render(
      <AuthContextComponent>
        <MockComponent />
      </AuthContextComponent>
    );
  });

  it("Deve exibir 'Not logged in' inicialmente", () => {
    expect(screen.getByText("Not logged in")).toBeInTheDocument();
  });

  it("Deve permitir login ao clicar no botão de login", async () => {
    const loginButton = screen.getByText("Login");
    fireEvent.click(loginButton);

    await waitFor(() => {
      expect(screen.getByText("123")).toBeInTheDocument();
    });
  });

  it("Deve permitir logout ao clicar no botão de logout", async () => {
    const loginButton = screen.getByText("Login");
    fireEvent.click(loginButton);

    const logoutButton = screen.getByText("Logout");
    fireEvent.click(logoutButton);

    await waitFor(() => {
      expect(screen.getByText("Not logged in")).toBeInTheDocument();
    });
  });

  // it("Deve verificar que o login persiste no localStorage", async () => {
  //   const loginButton = screen.getByText("Login");
  //   fireEvent.click(loginButton);

  //   await waitFor(() => {
  //     expect(localStorage.getItem("loggedInUser")).not.toBeNull();
  //   });
  // });
});
