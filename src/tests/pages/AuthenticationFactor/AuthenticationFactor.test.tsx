import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { AuthenticationFactor } from "@/pages/AuthenticationFactor";
import { BrowserRouter } from "react-router-dom";
import { AuthContext } from "@/contexts/AuthContext";

vi.mock("react-hot-toast", () => ({
  default: {
    error: vi.fn(),
    success: vi.fn(),
  },
}));

vi.mock("@/services/api", () => ({
  api: {
    post: vi.fn(),
  },
}));

const loggedInUserMock = null;
const setLoggedInUserMock = vi.fn();

const renderWithContext = () =>
  render(
    <AuthContext.Provider
      value={{
        loggedInUser: loggedInUserMock,
        setLoggedInUser: setLoggedInUserMock,
        loading: false,
        fetchUser: async () => {},
      }}
    >
      <BrowserRouter>
        <AuthenticationFactor />
      </BrowserRouter>
    </AuthContext.Provider>
  );

describe("AuthenticationFactor", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    setLoggedInUserMock.mockClear();
    renderWithContext();
  });

  it("Deve renderizar 6 inputs para o código", () => {
    const inputs = screen.getAllByRole("textbox");
    expect(inputs).toHaveLength(6);
  });

  it("Deve renderizar botão de enviar desabilitado inicialmente", () => {
    const button = screen.getByRole("button", { name: /verificar código/i });
    expect(button).toBeDisabled();
  });

  it("Deve impedir entrada de letras nos inputs", () => {
    const inputs = screen.getAllByRole("textbox");
    fireEvent.change(inputs[0], { target: { value: "a" } });
    expect(inputs[0]).toHaveValue("");
  });

  it("Deve aceitar números nos inputs", () => {
    const inputs = screen.getAllByRole("textbox");
    fireEvent.change(inputs[0], { target: { value: "1" } });
    expect(inputs[0]).toHaveValue("1");
  });

  it("Deve habilitar botão quando todos inputs estiverem preenchidos com números", async () => {
    const inputs = screen.getAllByRole("textbox");
    for (let i = 0; i < 6; i++) {
      fireEvent.change(inputs[i], { target: { value: `${i + 1}` } });
    }
    const button = screen.getByRole("button", { name: /verificar código/i });

    await waitFor(() => {
      expect(button).not.toBeDisabled();
    });
  });

  it("Deve alternar estado do checkbox de dispositivo confiável", async () => {
    const checkboxArea = screen.getByText("Este é um dispositivo confiável").closest("label")!.querySelector("div");

    expect(checkboxArea).toBeInTheDocument();
    expect(checkboxArea!.querySelector("svg")).not.toBeInTheDocument();

    fireEvent.click(checkboxArea!);

    await waitFor(() => {
      expect(checkboxArea!.querySelector("svg")).toBeInTheDocument();
    });

    fireEvent.click(checkboxArea!);

    await waitFor(() => {
      expect(checkboxArea!.querySelector("svg")).not.toBeInTheDocument();
    });
  });
});
