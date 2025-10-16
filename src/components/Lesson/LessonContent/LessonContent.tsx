import { useLesson } from "@/hooks/useLesson";
import { Loading } from "@/components/common/Loading";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useMarkdownContent } from "@/hooks/useMarkdownContent";
import YouTube from "react-youtube";
import { getYouTubeVideoId } from "@/utils/getYouTubeVideoId";

const PreWithWrap = ({ children }: { children?: React.ReactNode }) => {
  return <pre className="whitespace-pre-wrap break-all">{children}</pre>;
};

export function LessonContent({ lessonId }: { lessonId: string }) {
  const { lesson, loading, error } = useLesson(lessonId);
  const contentUrl = lesson?.content && lesson.content.startsWith("http") ? lesson.content : null;
  const { content: markdownContent, loading: markdownLoading, error: markdownError } = useMarkdownContent(contentUrl);

  if (loading) return <Loading color="#39BFA7" />;
  if (error) return <p className="text-red-500">{error}</p>;
  if (!lesson) return <p className="italic text-gray-500">Lição não encontrada.</p>;

  const videoId = lesson.urlVideo ? getYouTubeVideoId(lesson.urlVideo) : null;
  const finalContent = contentUrl ? markdownContent : lesson.content || "Conteúdo não disponível.";

  return (
    <div>
      <div className="flex flex-col">
        <h3 className="text-heading-4 font-bold my-2">🧠 {lesson.title || "Título indisponível"}</h3>
        {lesson.urlVideo ? (
          <div className="relative mt-6 rounded-2xl overflow-hidden">
            <YouTube
              videoId={videoId || undefined}
              className="w-full aspect-video"
              opts={{
                width: "100%",
                height: "100%",
                playerVars: {
                  autoplay: 0,
                },
              }}
            />
          </div>
        ) : (
          <p className="italic text-gray-500 mt-6">Vídeo não disponível.</p>
        )}
      </div>

      <div className="mt-8 prose max-w-none">
        <h3 className="text-heading-5 font-bold mb-4">📖 Conteúdo</h3>
        {markdownLoading ? (
          <p className="mb-4">Carregando conteúdo...</p>
        ) : markdownError ? (
          <p className="text-red-500 mb-4">{markdownError}</p>
        ) : (
          <div className="overflow-x-auto">
            <div className="mb-10">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  pre: PreWithWrap,
                }}
              >
                {finalContent}
              </ReactMarkdown>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
