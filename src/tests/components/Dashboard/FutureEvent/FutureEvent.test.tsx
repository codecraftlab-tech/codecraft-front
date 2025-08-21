import { FutureEvent } from "@/components/Dashboard/FutureEvent";
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";

describe("FutureEvent", () => {
  const mockEvent = {
    id: "1",
    title: "Evento de Teste",
    image: "https://example.com/event.png",
    description: "Descrição do evento de teste",
    location: "São Paulo",
    eventDate: "2025-08-20T10:00:00Z",
    createdAt: "2025-08-01T10:00:00Z",
    link: "https://example.com/event",
  };

  it("Deve renderizar o título, local e data formatada", () => {
    render(<FutureEvent {...mockEvent} />);

    expect(screen.getByText(mockEvent.title)).toBeInTheDocument();
    expect(screen.getByText(/São Paulo - 20 de agosto/i)).toBeInTheDocument();
  });

  it("Deve renderizar a descrição do evento", () => {
    render(<FutureEvent {...mockEvent} />);
    expect(screen.getByText(mockEvent.description)).toBeInTheDocument();
  });

  it("Deve renderizar a imagem do evento quando fornecida", () => {
    render(<FutureEvent {...mockEvent} />);
    const img = screen.getByAltText(mockEvent.title) as HTMLImageElement;
    expect(img).toBeInTheDocument();
    expect(img.src).toContain("example.com/event.png");
  });

  it("Deve exibir fallback quando não houver imagem", () => {
    render(<FutureEvent {...mockEvent} image={""} />);
    expect(screen.getByText("Sem imagem")).toBeInTheDocument();
    const container = screen.getByLabelText("Imagem do evento indisponível");
    expect(container).toBeInTheDocument();
  });
});
