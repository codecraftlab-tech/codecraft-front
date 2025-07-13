import { Button } from "@/components/common/Button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

type Lesson = {
  id: number;
  title: string;
  videoUrl: string;
  materials: { name: string; url: string }[];
};

const mockLessons: Lesson[] = [
  {
    id: 1,
    title: "Introdução ao React",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    materials: [
      { name: "Slides da Aula", url: "https://example.com/slides-react" },
      { name: "Código Fonte", url: "https://example.com/codigo-react" },
    ],
  },
  {
    id: 2,
    title: "Hooks no React",
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
    materials: [{ name: "Documentação Oficial", url: "https://react.dev/learn/hooks" }],
  },
];

export function LessonPanel() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentLesson = lessons[currentIndex];

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex((prev) => prev - 1);
  };

  const handleNext = () => {
    if (currentIndex < lessons.length - 1) setCurrentIndex((prev) => prev + 1);
  };

  useEffect(() => {
    setTimeout(() => {
      setLessons(mockLessons);
    }, 500);
  }, []);

  return (
    <div className="h-full flex flex-col bg-gray-200 text-white text-center rounded-lg shadow">
      <div className="bg-[#F7963D] font-bold p-2 max-w-[200px] rounded">
        <h2 className="text-2xl font-mono">Lições</h2>
      </div>

      <div className="flex-1 h-0 overflow-y-auto pt-6 px-8 text-black bg-white text-left font-mono rounded-xl">
        {currentLesson ? (
          <div>
            <h3 className="text-heading-4 font-bold my-2">🧠 {currentLesson.title}</h3>
            <video controls src={currentLesson.videoUrl} className="w-1/2 mt-6 rounded" />
            <div className="my-8">
              <h3 className="text-heading-4 font-bold my-4">📚 Links úteis para aprofundamento</h3>
              <ul className="list-disc list-inside">
                {currentLesson.materials.map((material, idx) => (
                  <li className="my-4" key={idx}>
                    <a href={material.url} target="_blank" rel="noopener noreferrer" className="text-[#F27B13] underline text-xl">
                      {material.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex justify-end p-2 gap-2 mt-36">
              <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-large" type="submit" style={{ padding: "10px 10px" }} onClick={handlePrev}>
                <ArrowLeft size={24} />
              </Button>
              <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-large" type="submit" style={{ padding: "10px 10px" }} onClick={handleNext}>
                <ArrowRight size={24} />
              </Button>
            </div>
          </div>
        ) : (
          <p>Nenhuma lição disponível</p>
        )}
      </div>
    </div>
  );
}
