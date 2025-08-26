import { useLesson } from "@/hooks/useLesson";
import { Loading } from "@/components/common/Loading";

export function LessonContent({ lessonId }: { lessonId: string }) {
  const { lesson, loading, error } = useLesson(lessonId);

  if (loading) return <Loading color="#39BFA7" />;
  if (error) return <p className="text-red-500">{error}</p>;
  if (!lesson) return <p className="italic text-gray-500">Lição não encontrada.</p>;

  return (
    <div>
      <div className="flex flex-col items-center">
        <h3 className="text-heading-4 font-bold my-2">🧠 {lesson.title || "Título indisponível"}</h3>
        {lesson.urlVideo ? <video controls src={lesson.urlVideo} className="w-full mt-6 rounded-2xl" /> : <p className="italic text-gray-500 mt-6">Vídeo não disponível</p>}
      </div>

      <div className="mt-8">
        <h3 className="text-heading-5 font-bold">📖 Conteúdo</h3>
        <p className="mt-2 text-lg">{lesson.content || "Conteúdo não disponível."}</p>
      </div>
    </div>
  );
}
