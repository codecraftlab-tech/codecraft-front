import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import "@testing-library/jest-dom/vitest";
import { Footer } from "@/components/common/Footer";
import { MemoryRouter } from "react-router-dom";

describe("Footer", () => {
  beforeEach(() => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    );
  });

  it("Deve renderizar o componente Footer com elementos principais", () => {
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
    socialIcons.forEach((icon) => {
      const iconElement = screen.getByAltText(`Ícone do ${icon}`);
      expect(iconElement).toBeInTheDocument();
    });

    const allLinks = [
      "Desenvolvimento",
      "HTML",
      "Java",
      "CSS",
      "Sobre",
      "Torne-se instrutor",
      "Contato",
      "Carreira",
      "Central de ajuda",
      "Perguntas frequentes",
      "Termos e condições",
      "Política de privacidade",
    ];
    allLinks.forEach((linkText) => {
      const link = screen.getByText(linkText);
      expect(link).toBeInTheDocument();
    });

    expect(screen.getByAltText("App Store")).toBeInTheDocument();
    expect(screen.getByAltText("Play Store")).toBeInTheDocument();
    expect(
      screen.getByText(/© 2024 - CodeCraft. Todos os direitos reservados/i)
    ).toBeInTheDocument();
  });

  it("Deve alterar o ícone ao passar o mouse (hover) em uma rede social", () => {
    const facebookIcon = screen.getByAltText("Ícone do Facebook");
    const defaultSrc = facebookIcon.getAttribute("src");

    fireEvent.mouseEnter(facebookIcon);
    const hoverSrc = facebookIcon.getAttribute("src");

    expect(hoverSrc).not.toBe(defaultSrc);

    fireEvent.mouseLeave(facebookIcon);
    const afterLeaveSrc = facebookIcon.getAttribute("src");

    expect(afterLeaveSrc).toBe(defaultSrc);
  });
});
