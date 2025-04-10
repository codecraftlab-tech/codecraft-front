import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import "@testing-library/jest-dom/vitest";
import { WelcomeBanner } from "@/components/Landing/WelcomeBanner";
import { WhoIsItFor } from "@/components/Landing/WhoIsItFor";
import { Tracks } from "@/components/Landing/Tracks";
import { AboutUs } from "@/components/Landing/AboutUs";

describe("Landing", () => {
  it("Deve renderizar todos os componentes da página Landing", () => {
    render(
      <>
        <WelcomeBanner />
        <WhoIsItFor />
        <Tracks />
        <AboutUs />
      </>
    );

    expect(screen.getByTestId("app-welcomebanner")).toBeInTheDocument();
    expect(screen.getByTestId("app-whoisitfor")).toBeInTheDocument();
    expect(screen.getByTestId("app-tracks")).toBeInTheDocument();
    expect(screen.getByTestId("app-aboutus")).toBeInTheDocument();
  });
});
