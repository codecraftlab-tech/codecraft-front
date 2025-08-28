import { Button } from "@/components/common/Button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Toaster } from "react-hot-toast";
import { LessonContent } from "../LessonContent";
import { QuestionPanel } from "../QuestionPanel";
import { useLesson } from "@/hooks/useLesson";
import { useEffect, useState } from "react";
import { Loading } from "@/components/common/Loading";
import { LessonPanelProps } from "@/interfaces/LessonPanelProps";

type Slide = { type: "lesson"; data: { id: string } } | { type: "questions"; data: { questionIds: string[] } };

export function LessonPanel({ lessonId, onPrevLesson, onNextLesson, disablePrev, disableNext }: LessonPanelProps) {
  const { lesson, loading, error } = useLesson(lessonId);
  const [slides, setSlides] = useState<Slide[]>([]);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  useEffect(() => {
    setSlides([]);
    setCurrentSlideIndex(0);
  }, [lessonId]);

  useEffect(() => {
    if (lesson) {
      const newSlides: Slide[] = [{ type: "lesson", data: { id: lesson.id } }];
      if (lesson.questionsPage?.content?.length) {
        const questionIds = lesson.questionsPage.content.map((q) => q.id);
        newSlides.push({ type: "questions", data: { questionIds } });
      }
      setSlides(newSlides);
    }
  }, [lesson]);

  if (loading) return <Loading color="#39BFA7" />;
  if (error) return <p className="text-red-500">{error}</p>;
  if (!lesson) return <p className="italic text-gray-500">Lição não encontrada.</p>;

  const currentSlide = slides[currentSlideIndex];

  const handlePrev = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(currentSlideIndex - 1);
    } else {
      onPrevLesson();
    }
  };

  const handleNext = () => {
    if (currentSlideIndex < slides.length - 1) {
      setCurrentSlideIndex(currentSlideIndex + 1);
    } else {
      onNextLesson();
    }
  };

  function renderSlide() {
    if (loading || !slides.length) {
      return <Loading color="#39BFA7" />;
    }

    if (currentSlide.type === "lesson") {
      return <LessonContent lessonId={currentSlide.data.id} />;
    }

    return <QuestionPanel questionIds={currentSlide.data.questionIds} />;
  }

  return (
    <div className="h-full flex flex-col bg-gray-200 text-white text-center rounded-lg shadow relative">
      <Toaster />

      <div className="flex-1 relative pt-6 px-8 text-black bg-white text-left font-mono rounded-xl overflow-auto">{renderSlide()}</div>
      <div className="absolute bottom-4 right-4 flex gap-2">
        <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-large" type="button" aria-label="Anterior" style={{ padding: "10px 10px" }} onClick={handlePrev} disabled={currentSlideIndex === 0 ? disablePrev : false}>
          <ArrowLeft size={24} />
        </Button>
        <Button btn="btn" btnType="btn-gradient-2" font="font-mono" text="text-large" type="button" aria-label="Próximo" style={{ padding: "10px 10px" }} onClick={handleNext} disabled={currentSlideIndex === slides.length - 1 ? disableNext : false}>
          <ArrowRight size={24} />
        </Button>
      </div>
    </div>
  );
}
