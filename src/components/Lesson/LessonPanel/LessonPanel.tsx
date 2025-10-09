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

export function LessonPanel({ lessonId, onPrevLesson, onNextLesson, onSlideChange, disablePrev, disableNext, onQuestionSelect, onCompleteLesson }: LessonPanelProps) {
  const { lesson, loading, error } = useLesson(lessonId);
  const [slides, setSlides] = useState<Slide[]>([]);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  useEffect(() => {
    setSlides([]);
    setCurrentSlideIndex(0);
  }, [lessonId]);

  useEffect(() => {
    if (!lesson) return;

    const newSlides: Slide[] = [{ type: "lesson", data: { id: lesson.id } }];

    if (lesson.questionsPage?.content?.length) {
      newSlides.push({
        type: "questions",
        data: { questionIds: lesson.questionsPage.content.map((q) => q.id) },
      });
    }

    setSlides(newSlides);
  }, [lesson]);

  const currentSlide = slides[currentSlideIndex];
  useEffect(() => {
    if (currentSlide && onSlideChange) {
      onSlideChange(currentSlide.type === "questions");
    }
  }, [currentSlide, onSlideChange]);

  const handlePrev = () => {
    if (currentSlideIndex > 0) setCurrentSlideIndex(currentSlideIndex - 1);
    else onPrevLesson();
  };

  const handleNext = async () => {
    const isLastSlide = currentSlideIndex === slides.length - 1;

    if (isLastSlide) {
      if (onCompleteLesson) {
        await onCompleteLesson();
      }
      onNextLesson();
    } else {
      setCurrentSlideIndex(currentSlideIndex + 1);
    }
  };

  const renderSlide = () => {
    if (loading) return <Loading color="#39BFA7" />;
    if (error) return <p className="text-red-500">{error}</p>;
    if (!lesson) return <p className="italic text-gray-500">Lição não encontrada.</p>;
    if (!slides.length) return <p className="text-gray-500 italic">Nenhum conteúdo disponível.</p>;

    if (currentSlide.type === "lesson") return <LessonContent lessonId={currentSlide.data.id} />;
    return <QuestionPanel questionIds={currentSlide.data.questionIds} onQuestionSelect={onQuestionSelect} />;
  };

  useEffect(() => {
    if (currentSlide?.type === "questions" && currentSlide.data.questionIds.length) {
      onQuestionSelect?.(currentSlide.data.questionIds[0]);
    }
  }, [currentSlide, onQuestionSelect]);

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
