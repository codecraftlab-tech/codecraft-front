import { render, screen } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import { CourseCard } from "@/components/Course/CourseCard";
import { MemoryRouter } from "react-router-dom";
import CubeIcon from "@/assets/icons/Cuboapagado.png";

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
    expect(icon).toHaveAttribute("src");
  });

  it("Deve renderizar a imagem do curso quando fornecida", () => {
    const img = screen.getByAltText(course.title);
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", course.img);
  });

  it("O link deve apontar para a rota correta", () => {
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", `/leveling/${course.id}`);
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
});
