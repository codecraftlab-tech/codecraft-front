import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import { MemoryRouter } from "react-router-dom";
import CubeIcon from "@/assets/icons/Cuboapagado.png";
import StarIcon from "@/assets/icons/ESTRELA.png";
import { CourseCard } from "@/components/Course/CourseCard";

describe("CourseCard", () => {
  const course = {
    id: "1",
    title: "Curso de Teste",
    img: "https://example.com/image.png",
    description: "Descrição do curso de teste",
    category: "Categoria de Teste",
    workload: 40,
    isActive: true,
    unitsPage: {
      content: [],
    },
  };

  beforeEach(() => {
    render(
      <MemoryRouter>
        <CourseCard {...course} />
      </MemoryRouter>
    );
  });

  it("Deve renderizar o título do curso", () => {
    expect(screen.getByText(course.title)).toBeInTheDocument();
  });

  it("Deve renderizar o ícone StarIcon", () => {
    const icon = screen.getByAltText("Ícone");
    expect(icon).toBeInTheDocument();
    expect(icon).toHaveAttribute("src", StarIcon);
  });

  it("Deve renderizar a imagem do curso quando fornecida", () => {
    const img = screen.getByAltText(course.title);
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", course.img);
  });

  it("Deve renderizar a imagem fallback quando não fornecida", () => {
    render(
      <MemoryRouter>
        <CourseCard id="2" title="Outro Curso" img={undefined} description="Descrição do outro curso" category="Categoria Teste" workload={20} isActive={true} unitsPage={{ content: [] }} />
      </MemoryRouter>
    );

    const img = screen.getByAltText("Outro Curso");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", CubeIcon);
  });

  it("Deve abrir o modal ao clicar na imagem do curso", () => {
    const button = screen.getByRole("button");
    fireEvent.click(button);

    const modal = screen.getByText(/começar/i);
    expect(modal).toBeInTheDocument();
  });
});
