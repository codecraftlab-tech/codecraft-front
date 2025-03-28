import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import "@testing-library/jest-dom/vitest";
import { Landing } from "@/pages/Landing";

describe("Landing", () => {
  it("Deve renderizar a página Landing", () => {
    render(<Landing />);

    const landingElement = screen.getByText(/Landing Page/i);
    expect(landingElement).toBeInTheDocument();
  });
});
