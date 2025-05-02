import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import "@testing-library/jest-dom/vitest";
import { Button } from "@/components/common/Button";

describe("Button", () => {
  it("Deve renderizar o botão com as classes e texto corretos", () => {
    const classProps = {
      btn: "btn",
      btnType: "btn-gradient",
      font: "font-mono",
      text: "text-large",
    };

    render(<Button {...classProps}>Clique aqui</Button>);

    const button = screen.getByTestId("app-button");

    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent("Clique aqui");
    expect(button).toHaveClass("btn");
    expect(button).toHaveClass("btn-gradient");
    expect(button).toHaveClass("font-mono");
    expect(button).toHaveClass("text-large");
  });
});
