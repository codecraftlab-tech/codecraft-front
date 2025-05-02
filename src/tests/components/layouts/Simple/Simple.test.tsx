import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { SimpleLayout } from "@/components/layouts/Simple/SimpleLayout";

describe("SimpleLayout", () => {
  it("Deve renderizar o conteúdo do Outlet", () => {
    render(
      <MemoryRouter initialEntries={["/teste"]}>
        <Routes>
          <Route element={<SimpleLayout />}>
            <Route
              path="/teste"
              element={<div data-testid="rota-filho">Conteúdo da rota</div>}
            />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByTestId("rota-filho")).toBeInTheDocument();
    expect(screen.getByText("Conteúdo da rota")).toBeInTheDocument();
  });
});
