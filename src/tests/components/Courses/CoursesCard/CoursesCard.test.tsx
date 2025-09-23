import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, vi, beforeEach, expect } from "vitest";
import { BrowserRouter } from "react-router-dom";
import { CoursesCard } from "@/components/Courses/CoursesCard";

describe("CoursesCard", () => {
  const mockOnEnroll = vi.fn();

  const renderComponent = (props = {}) =>
    render(
      <BrowserRouter>
        <CoursesCard id="course-1" title="Curso Teste" hours={10} icon="icon.png" isEnrolled={false} isLoading={false} onEnroll={mockOnEnroll} {...props} />
      </BrowserRouter>
    );

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("deve renderizar título e horas", () => {
    renderComponent();
    expect(screen.getByText("Curso Teste")).toBeInTheDocument();
    expect(screen.getByText("10h")).toBeInTheDocument();
  });

  it("deve renderizar a imagem com alt correto", () => {
    renderComponent();
    const img = screen.getByRole("img");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("alt", "Curso Teste");
  });

  it("deve renderizar botão 'Matricular' quando não está inscrito nem carregando", () => {
    renderComponent();
    expect(screen.getByRole("button", { name: "Matricular" })).toBeInTheDocument();
  });

  it("deve mostrar 'Carregando...' quando está carregando", () => {
    renderComponent({ isLoading: true });
    expect(screen.getByRole("button")).toHaveTextContent("Carregando...");
  });

  it("deve mostrar 'Matriculado' quando já está inscrito", () => {
    renderComponent({ isEnrolled: true });
    expect(screen.getByRole("button")).toHaveTextContent("Matriculado");
  });

  it("deve chamar onEnroll ao clicar no botão se não estiver inscrito", () => {
    renderComponent();
    const button = screen.getByRole("button", { name: "Matricular" });
    fireEvent.click(button);
    expect(mockOnEnroll).toHaveBeenCalledWith("course-1");
  });

  it("não deve chamar onEnroll se já estiver inscrito", () => {
    renderComponent({ isEnrolled: true });
    const button = screen.getByRole("button", { name: "Matriculado" });
    fireEvent.click(button);
    expect(mockOnEnroll).not.toHaveBeenCalled();
  });

  it("não deve chamar onEnroll se estiver carregando", () => {
    renderComponent({ isLoading: true });
    const button = screen.getByRole("button", { name: "Carregando..." });
    fireEvent.click(button);
    expect(mockOnEnroll).not.toHaveBeenCalled();
  });
});
