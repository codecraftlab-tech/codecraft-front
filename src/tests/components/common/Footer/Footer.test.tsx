import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import "@testing-library/jest-dom/vitest";
import { Footer } from "@/components/common/Footer";
import { MemoryRouter } from "react-router-dom";

describe("Footer", () => {
  it("Deve renderizar o componente Footer com elementos principais", () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    );

    const footerText = screen.getByText(
      /A maior plataforma adaptativa para ensino de programação!/i
    );
    expect(footerText).toBeInTheDocument();

    const socialIcons = [
      "Facebook",
      "Instagram",
      "LinkedIn",
      "Twitter",
      "YouTube",
    ];
    socialIcons.forEach((iconAlt) => {
      const icon = screen.getByAltText(iconAlt);
      expect(icon).toBeInTheDocument();
    });

    const quickLinks = ["Sobre", "Torne-se instrutor", "Contato", "Carreira"];
    quickLinks.forEach((linkText) => {
      const link = screen.getByText(linkText);
      expect(link).toBeInTheDocument();
    });

    const popularLinks = ["Desenvolvimento", "HTML", "Java", "CSS"];
    popularLinks.forEach((linkText) => {
      const link = screen.getByText(linkText);
      expect(link).toBeInTheDocument();
    });

    const supportLinks = [
      "Central de ajuda",
      "Perguntas frequentes",
      "Termos e condições",
      "Política de privacidade",
    ];
    supportLinks.forEach((linkText) => {
      const link = screen.getByText(linkText);
      expect(link).toBeInTheDocument();
    });

    const appStoreImage = screen.getByAltText("App Store");
    const playStoreImage = screen.getByAltText("Play Store");
    expect(appStoreImage).toBeInTheDocument();
    expect(playStoreImage).toBeInTheDocument();

    const copyright = screen.getByText(
      /© 2024 - CodeCraft. Todos os direitos reservados/i
    );
    expect(copyright).toBeInTheDocument();
  });
});
