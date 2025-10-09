import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, Mock } from "vitest";
import "@testing-library/jest-dom/vitest";
import { LessonContent } from "@/components/Lesson/LessonContent";
import { useLesson } from "@/hooks/useLesson";
import { useMarkdownContent } from "@/hooks/useMarkdownContent";

vi.mock("@/hooks/useLesson");
vi.mock("@/hooks/useMarkdownContent");
vi.mock("react-youtube", () => ({
  default: ({ videoId }: { videoId: string }) => <div data-testid="youtube-player" data-videoid={videoId}></div>,
}));
vi.mock("react-markdown", () => ({
  default: ({ children }: { children: string }) => <div data-testid="markdown-content">{children}</div>,
}));

const mockUseLesson = useLesson as unknown as Mock;
const mockUseMarkdownContent = useMarkdownContent as unknown as Mock;

describe("LessonContent", () => {
  it("Deve exibir Loading quando 'useLesson' estiver carregando", () => {
    mockUseLesson.mockReturnValue({ lesson: null, loading: true, error: null });
    mockUseMarkdownContent.mockReturnValue({ content: "", loading: false, error: null });

    render(<LessonContent lessonId="1" />);
    expect(screen.getByLabelText("Carregando")).toBeInTheDocument();
  });

  it("Deve exibir mensagem de erro se 'useLesson' falhar", () => {
    mockUseLesson.mockReturnValue({ lesson: null, loading: false, error: "Falha ao carregar lição" });
    mockUseMarkdownContent.mockReturnValue({ content: "", loading: false, error: null });

    render(<LessonContent lessonId="1" />);
    expect(screen.getByText("Falha ao carregar lição")).toBeInTheDocument();
  });

  it("Deve renderizar o título e o player do YouTube", async () => {
    mockUseLesson.mockReturnValue({
      lesson: {
        id: "1",
        title: "Aula de Teste com YouTube",
        urlVideo: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
        content: "Conteúdo simples",
      },
      loading: false,
      error: null,
    });
    mockUseMarkdownContent.mockReturnValue({ content: "", loading: false, error: null });

    render(<LessonContent lessonId="1" />);

    expect(screen.getByText("🧠 Aula de Teste com YouTube")).toBeInTheDocument();

    const player = await screen.findByTestId("youtube-player");
    expect(player).toBeInTheDocument();
    expect(player).toHaveAttribute("data-videoid", "dQw4w9WgXcQ");
  });

  it("Deve exibir 'Carregando conteúdo...' quando o markdown estiver carregando", () => {
    mockUseLesson.mockReturnValue({
      lesson: {
        id: "1",
        title: "Aula de Teste",
        urlVideo: null,
        content: "http://example.com/content.md",
      },
      loading: false,
      error: null,
    });
    mockUseMarkdownContent.mockReturnValue({ content: "", loading: true, error: null });

    render(<LessonContent lessonId="1" />);
    expect(screen.getByText("Carregando conteúdo...")).toBeInTheDocument();
  });

  it("Deve renderizar o conteúdo Markdown quando carregado", async () => {
    mockUseLesson.mockReturnValue({
      lesson: {
        id: "1",
        title: "Aula de Teste",
        urlVideo: null,
        content: "http://example.com/content.md",
      },
      loading: false,
      error: null,
    });
    mockUseMarkdownContent.mockReturnValue({ content: "## Título do Markdown", loading: false, error: null });

    render(<LessonContent lessonId="1" />);

    const markdownComponent = await screen.findByTestId("markdown-content");
    expect(markdownComponent).toHaveTextContent("## Título do Markdown");
  });
});
