import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import "@testing-library/jest-dom/vitest";
import { Faq } from "@/components/Landing/Faq";

describe("Faq", () => {
  const perguntas = [
    "O CodeCraft é gratuito?",
    "O conteúdo é gravado ou ao vivo?",
    "Preciso de experiência para começar?",
    "Como as empresas podem usar o CodeCraft?",
    "Recebo certificado ao finalizar uma trilha?",
  ];

  const respostas = [
    "Sim, o CodeCraft é totalmente gratuito para todos os usuários.",
    "O conteúdo é majoritariamente gravado, com sessões ao vivo em eventos especiais.",
    "Não! O conteúdo é pensado para iniciantes, sem exigir experiência prévia.",
    "Empresas podem usar o CodeCraft como plataforma de treinamento e recrutamento.",
    "Sim, ao concluir uma trilha você recebe um certificado digital.",
  ];

  it("Deve renderizar o título do componente", () => {
    render(<Faq />);

    const heading = screen.getByRole("heading", {
      name: /perguntas frequentes/i,
    });
    expect(heading).toBeInTheDocument();
  });

  it("Deve renderizar todos os botões de pergunta", () => {
    render(<Faq />);

    perguntas.forEach((pergunta) => {
      const button = screen.getByRole("button", { name: pergunta });
      expect(button).toBeInTheDocument();
    });

    const botoes = screen.getAllByRole("button");
    expect(botoes).toHaveLength(perguntas.length);
  });

  it("Deve exibir a resposta ao clicar em uma pergunta e esconder ao clicar novamente", () => {
    render(<Faq />);

    const pergunta = screen.getByRole("button", {
      name: perguntas[0],
    });

    fireEvent.click(pergunta);
    const respostaWrapper = screen.getByTestId("resposta-0");

    expect(respostaWrapper).toHaveClass("max-h-40");
    expect(respostaWrapper).not.toHaveClass("max-h-0");

    fireEvent.click(pergunta);
    expect(respostaWrapper).toHaveClass("max-h-0");
  });

  it("Deve mostrar apenas uma resposta por vez", () => {
    render(<Faq />);

    const primeiraPergunta = screen.getByRole("button", {
      name: perguntas[0],
    });
    const segundaPergunta = screen.getByRole("button", {
      name: perguntas[1],
    });

    fireEvent.click(primeiraPergunta);
    const resposta1 = screen.getByText(respostas[0]);
    expect(resposta1).toBeInTheDocument();

    fireEvent.click(segundaPergunta);
    const resposta2 = screen.getByText(respostas[1]);
    expect(resposta2).toBeInTheDocument();

    expect(resposta1.parentElement).toHaveClass("max-h-0");
  });
});
