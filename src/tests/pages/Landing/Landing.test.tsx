import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import "@testing-library/jest-dom/vitest";
import { WelcomeBanner } from "@/components/Landing/WelcomeBanner";

describe("Landing", () => {
  it("Deve renderizar todos os componentes da página Landing", () => {
    render(<WelcomeBanner />);

    expect(screen.getByTestId("app-welcomebanner")).toBeInTheDocument();
  });
});
