import { Lesson } from "@/interfaces/Lesson";

export function LessonContent({ lesson }: { lesson: Lesson }) {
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
