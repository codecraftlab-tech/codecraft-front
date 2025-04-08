import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import "@testing-library/jest-dom/vitest";
import { Footer } from "@/components/common/Footer";

describe("Footer", () => {
  it("Deve renderizar o componente Footer", () => {
    render(<Footer />);

    const footerElement = screen.getByText(/Footer/i);
    expect(footerElement).toBeInTheDocument();
  });
});
