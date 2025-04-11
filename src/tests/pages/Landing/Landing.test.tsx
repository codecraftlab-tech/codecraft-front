import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import "@testing-library/jest-dom/vitest";
import { WelcomeBanner } from "@/components/Landing/WelcomeBanner";
import { WhoIsItFor } from "@/components/Landing/WhoIsItFor";
import { Tracks } from "@/components/Landing/Tracks";
import { AboutUs } from "@/components/Landing/AboutUs";
import { FeedbackPage } from "@/components/Landing/FeedbackPage";
import { Faq } from "@/components/Landing/Faq";
import { BecomeTutor } from "@/components/Landing/BecomeTutor/BecomeTutor";
import { CallToAction } from "@/components/Landing/CallToAction";

describe("Landing", () => {
  it("Deve renderizar todos os componentes da página Landing", () => {
    render(
      <>
        <WelcomeBanner />
        <WhoIsItFor />
        <Tracks />
        <AboutUs />
        <FeedbackPage />
        <BecomeTutor />
        <Faq />
        <CallToAction />
      </>
    );

    expect(screen.getByTestId("app-welcomebanner")).toBeInTheDocument();
    expect(screen.getByTestId("app-whoisitfor")).toBeInTheDocument();
    expect(screen.getByTestId("app-tracks")).toBeInTheDocument();
    expect(screen.getByTestId("app-aboutus")).toBeInTheDocument();
    expect(screen.getByTestId("app-feedbackpage")).toBeInTheDocument();
    expect(screen.getByTestId("app-becometutor")).toBeInTheDocument();
    expect(screen.getByTestId("app-faq")).toBeInTheDocument();
    expect(screen.getByTestId("app-calltoaction")).toBeInTheDocument();
  });
});
