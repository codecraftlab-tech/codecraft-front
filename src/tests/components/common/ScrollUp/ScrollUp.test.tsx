import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import userEvent from "@testing-library/user-event";
import { ScrollUp } from "@/components/Landing/ScrollUp";
import { act } from "react-dom/test-utils";

describe("ScrollUp", () => {
  let scrollY = 0;

  beforeEach(() => {
    scrollY = 0;
    vi.resetAllMocks();

    Object.defineProperty(window, "scrollY", {
      get: () => scrollY,
      set: (val) => {
        scrollY = val;
      },
      configurable: true,
    });

    window.scrollTo = vi.fn();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it("Deve estar invisível ao carregar a página", () => {
    render(<ScrollUp />);
    const button = screen.getByRole("button", { name: /voltar ao topo/i });
    expect(button).toHaveClass("opacity-0");
    expect(button).toHaveClass("pointer-events-none");
  });

  it("Deve aparecer quando scrollY for maior que 200", async () => {
    render(<ScrollUp />);
    const button = screen.getByRole("button", { name: /voltar ao topo/i });

    expect(button).toHaveClass("opacity-0");

    await act(() => {
      scrollY = 300;
      window.dispatchEvent(new Event("scroll"));
      return Promise.resolve();
    });

    expect(button).toHaveClass("opacity-100");
    expect(button).not.toHaveClass("pointer-events-none");
  });

  it("Deve desaparecer novamente quando scrollY voltar a ser menor que 200", async () => {
    render(<ScrollUp />);
    const button = screen.getByRole("button", { name: /voltar ao topo/i });

    await act(() => {
      scrollY = 300;
      window.dispatchEvent(new Event("scroll"));
      return Promise.resolve();
    });

    expect(button).toHaveClass("opacity-100");

    await act(() => {
      scrollY = 150;
      window.dispatchEvent(new Event("scroll"));
      return Promise.resolve();
    });

    expect(button).toHaveClass("opacity-0");
    expect(button).toHaveClass("pointer-events-none");
  });

  it("Deve rolar para o topo ao clicar", async () => {
    const user = userEvent.setup();
    render(<ScrollUp />);
    const button = screen.getByRole("button", { name: /voltar ao topo/i });

    window.scrollY = 250;
    window.dispatchEvent(new Event("scroll"));

    await user.click(button);
    expect(window.scrollTo).toHaveBeenCalledWith({
      top: 0,
      behavior: "smooth",
    });
  });
});
