import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { CourseCard } from "@/components/Course/CourseCard";
import { CourseCardProps } from "@/interfaces/CourseCardProps";

vi.mock("@/components/Course/CourseStartModal", () => ({
  CourseStartModal: ({ isOpen }: { isOpen: boolean }) => (isOpen ? <div data-testid="start-modal">Modal de Início</div> : null),
}));

vi.mock("@/components/Course/CourseCompletedModal", () => ({
  CourseCompletedModal: ({ isOpen }: { isOpen: boolean }) => (isOpen ? <div data-testid="completed-modal">Modal de Concluído</div> : null),
}));

describe("CourseCard", () => {
  const baseProps: CourseCardProps = {
    id: "1",
    title: "Curso de Teste",
    img: "https://example.com/image.png",
    logoUrl: "https://example.com/logo.png",
    description: "Descrição do curso de teste",
    category: "Categoria de Teste",
    workload: 40,
    isActive: true,
    status: "NOT_STARTED",
    unitsPage: {
      content: [],
    },
  };

  it("Deve renderizar o título e as imagens corretamente", () => {
    render(
      <MemoryRouter>
        <CourseCard {...baseProps} />
      </MemoryRouter>
    );

    expect(screen.getByText(baseProps.title)).toBeInTheDocument();

    const logo = screen.getByAltText("Ícone");
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute("src", baseProps.logoUrl);

    const mainImage = screen.getByAltText(baseProps.title);
    expect(mainImage).toBeInTheDocument();
    expect(mainImage).toHaveAttribute("src", baseProps.img);
  });

  it('Deve abrir o CourseStartModal quando o status for "NOT_STARTED"', () => {
    render(
      <MemoryRouter>
        <CourseCard {...baseProps} status="NOT_STARTED" />
      </MemoryRouter>
    );

    const button = screen.getByRole("button", { name: baseProps.title });
    fireEvent.click(button);

    expect(screen.getByTestId("start-modal")).toBeInTheDocument();
    expect(screen.queryByTestId("completed-modal")).not.toBeInTheDocument();
  });

  it('Deve abrir o CourseStartModal quando o status for "IN_PROGRESS"', () => {
    render(
      <MemoryRouter>
        <CourseCard {...baseProps} status="IN_PROGRESS" />
      </MemoryRouter>
    );

    const button = screen.getByRole("button", { name: baseProps.title });
    fireEvent.click(button);

    expect(screen.getByTestId("start-modal")).toBeInTheDocument();
    expect(screen.queryByTestId("completed-modal")).not.toBeInTheDocument();
  });

  it('Deve abrir o CourseCompletedModal quando o status for "COMPLETED"', () => {
    render(
      <MemoryRouter>
        <CourseCard {...baseProps} status="COMPLETED" />
      </MemoryRouter>
    );

    const button = screen.getByRole("button", { name: baseProps.title });
    fireEvent.click(button);

    expect(screen.getByTestId("completed-modal")).toBeInTheDocument();
    expect(screen.queryByTestId("start-modal")).not.toBeInTheDocument();
  });
});
