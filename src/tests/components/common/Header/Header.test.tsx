import { render, screen } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import "@testing-library/jest-dom/vitest";
import { Header } from "@/components/common/Header";
import { BrowserRouter } from "react-router-dom";

describe("Header", () => {
  beforeEach(() => {
    render(
      <BrowserRouter>
        <Header />
      </BrowserRouter>
    );
  });

  it("Deve renderizar o logo", () => {
    const logo = screen.getByAltText("CodeCraft Logo");
    expect(logo).toBeInTheDocument();
  });

  it("Deve renderizar os links de navegação", () => {
    expect(screen.getByText(/Trilhas/i)).toBeInTheDocument();
    expect(screen.getByText(/Para Empresas/i)).toBeInTheDocument();
    expect(screen.getByText(/Seja um Tutor/i)).toBeInTheDocument();
  });

  it("Deve renderizar o botão de login", () => {
    const loginButton = screen.getByRole("button", { name: /Login/i });
    expect(loginButton).toBeInTheDocument();
  });
});
