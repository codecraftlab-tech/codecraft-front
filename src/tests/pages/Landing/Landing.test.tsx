import { render, screen } from "@testing-library/react";
import { describe, it, expect, beforeAll } from "vitest";
import "@testing-library/jest-dom/vitest";
import { MemoryRouter } from "react-router-dom";
import { Landing } from "@/pages/Landing";

beforeAll(() => {
  class IntersectionObserverMock {
    constructor() {}
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  }

  global.IntersectionObserver = IntersectionObserverMock as unknown as typeof IntersectionObserver;
});

describe("Landing", () => {
  it("Deve renderizar todos os componentes da página Landing", () => {
    render(
      <MemoryRouter>
        <Landing />
      </MemoryRouter>
    );

    expect(screen.getByTestId("app-welcomebanner")).toBeInTheDocument();
    expect(screen.getByTestId("app-whoisitfor")).toBeInTheDocument();
    expect(screen.getByTestId("app-tracks")).toBeInTheDocument();
    expect(screen.getByTestId("app-aboutus")).toBeInTheDocument();
    expect(screen.getByTestId("app-feedback")).toBeInTheDocument();
    expect(screen.getByTestId("app-becometutor")).toBeInTheDocument();
    expect(screen.getByTestId("app-faq")).toBeInTheDocument();
    expect(screen.getByTestId("app-calltoaction")).toBeInTheDocument();
  });
});
