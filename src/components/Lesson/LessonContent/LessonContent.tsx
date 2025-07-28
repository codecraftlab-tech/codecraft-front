import { Lesson } from "@/interfaces/Lesson";

type LessonContentProps = {
  lesson: Lesson;
};

export function LessonContent({ lesson }: LessonContentProps) {
  return (
    <div>
      <div className="flex flex-col items-center">
        <h3 className="text-heading-4 font-bold my-2">🧠 {lesson.title}</h3>
        {lesson.urlVideo ? <video controls src={lesson.urlVideo} className="w-full mt-6 rounded-2xl" /> : <p className="italic text-gray-500 mt-6">Vídeo não disponível</p>}
      </div>

      <div>
        <h3 className="text-heading-5 font-bold mt-8">📖 Conteúdo</h3>
        <p className="mt-2 text-lg">{lesson.content}</p>
      </div>

      <div className="mt-4">
        <h3 className="text-heading-5 font-bold mt-8">📚 Links úteis para aprofundamento</h3>
        <ul className="list-disc list-inside">
          {lesson.materials?.length > 0 ? (
            lesson.materials.map((material, idx) => (
              <li className="my-4" key={idx}>
                <a href={material.url} target="_blank" rel="noopener noreferrer" className="text-[#F27B13] underline text-xl">
                  {material.name}
                </a>
              </li>
            ))
          ) : (
            <li className="my-4 text-gray-500">Materiais não disponíveis.</li>
          )}
        </ul>
      </div>
    </div>
  );
}
