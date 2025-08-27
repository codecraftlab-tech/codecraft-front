import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, Mock } from "vitest";
import "@testing-library/jest-dom/vitest";

vi.mock("@/hooks/useLesson", () => ({
  useLesson: vi.fn(),
}));

import { useLesson } from "@/hooks/useLesson";
import { LessonContent } from "@/components/Lesson/LessonContent";

describe("LessonContent", () => {
  const mockUseLesson = useLesson as unknown as Mock;

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("Deve exibir o componente Loading quando estiver carregando", () => {
    mockUseLesson.mockReturnValue({ lesson: null, loading: true, error: null });

    render(<LessonContent lessonId="1" />);
    expect(screen.getByLabelText("Carregando")).toBeInTheDocument();
  });

  it("Deve exibir mensagem de erro quando error estiver definido", () => {
    mockUseLesson.mockReturnValue({ lesson: null, loading: false, error: "Falha ao carregar" });

    render(<LessonContent lessonId="1" />);
    expect(screen.getByText("Falha ao carregar")).toBeInTheDocument();
  });

  it("Deve exibir mensagem de 'Lição não encontrada' quando não houver lesson", () => {
    mockUseLesson.mockReturnValue({ lesson: null, loading: false, error: null });

    render(<LessonContent lessonId="1" />);
    expect(screen.getByText("Lição não encontrada.")).toBeInTheDocument();
  });

  it("Deve renderizar título, vídeo e conteúdo quando lesson for válido", () => {
    mockUseLesson.mockReturnValue({
      lesson: {
        title: "Aula de Teste",
        urlVideo: "http://video.com/test.mp4",
        content: "Este é o conteúdo da lição",
      },
      loading: false,
      error: null,
    });

    const { container } = render(<LessonContent lessonId="1" />);
    expect(screen.getByText("🧠 Aula de Teste")).toBeInTheDocument();
    expect(container.querySelector("video")).toBeInTheDocument();
    expect(screen.getByText("Este é o conteúdo da lição")).toBeInTheDocument();
  });

  it("Deve mostrar fallback quando título, vídeo e conteúdo não estiverem disponíveis", () => {
    mockUseLesson.mockReturnValue({
      lesson: {
        title: "",
        urlVideo: "",
        content: "",
      },
      loading: false,
      error: null,
    });

    render(<LessonContent lessonId="1" />);
    expect(screen.getByText("🧠 Título indisponível")).toBeInTheDocument();
    expect(screen.getByText("Vídeo não disponível")).toBeInTheDocument();
    expect(screen.getByText("Conteúdo não disponível.")).toBeInTheDocument();
  });
});
