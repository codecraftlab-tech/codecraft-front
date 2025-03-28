import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import "@testing-library/jest-dom/vitest";
import { Header } from "@/components/Header";

describe("Header", () => {
  it("Deve renderizar o componente Header", () => {
    render(<Header />);

    const headerElement = screen.getByText(/Header/i);
    expect(headerElement).toBeInTheDocument();
  });
});
