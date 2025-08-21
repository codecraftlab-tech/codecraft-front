import { render, screen } from "@testing-library/react";
import { describe, it, beforeEach, vi, expect } from "vitest";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { PrivateRoute } from "@/components/common/PrivateRoute";
import { AuthContext } from "@/contexts/AuthContext";

describe("PrivateRoute", () => {
  const MockOutlet = () => <div>Conteúdo protegido</div>;

  let contextValue: any;

  const renderWithContext = () =>
    render(
      <AuthContext.Provider value={contextValue}>
        <MemoryRouter initialEntries={["/private"]}>
          <Routes>
            <Route element={<PrivateRoute />}>
              <Route path="/private" element={<MockOutlet />} />
            </Route>
            <Route path="/login" element={<div>Página de login</div>} />
          </Routes>
        </MemoryRouter>
      </AuthContext.Provider>
    );

  beforeEach(() => {
    contextValue = {
      loggedInUser: null,
      loading: false,
      setLoggedInUser: vi.fn(),
      fetchUser: vi.fn(),
    };
  });

  it("Deve renderizar o Loading quando loading for true", () => {
    contextValue.loading = true;
    renderWithContext();

    expect(screen.getByLabelText("Carregando")).toBeInTheDocument();
  });

  it("Deve redirecionar para /login se não houver usuário logado", () => {
    contextValue.loggedInUser = null;
    renderWithContext();

    expect(screen.getByText("Página de login")).toBeInTheDocument();
    expect(screen.queryByText("Conteúdo protegido")).not.toBeInTheDocument();
  });

  it("Deve renderizar o Outlet se usuário estiver logado", () => {
    contextValue.loggedInUser = { token: "abc123" };
    renderWithContext();

    expect(screen.getByText("Conteúdo protegido")).toBeInTheDocument();
  });
});
