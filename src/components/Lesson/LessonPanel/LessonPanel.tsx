import { Button } from "@/components/common/Button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useUnit } from "@/hooks/useUnit";
import { Toaster } from "react-hot-toast";
import { QuestionPanel } from "../QuestionPanel";
import { DropdownLessons } from "../DropdownLessons";
import { LessonContent } from "../LessonContent";

export function LessonPanel() {
  const { unit, loading, error } = useUnit("550e8400-e29b-41d4-a716-446655440011");
  const lessons = unit?.lessons ?? [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showQuestions, setShowQuestions] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const currentLesson = lessons[currentIndex];

  const handlePrev = () => {
    if (showQuestions) {
      setShowQuestions(false);
    } else if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setShowQuestions(false);
    }
  };

  const handleNext = () => {
    if (!showQuestions) {
      setShowQuestions(true);
    } else {
      if (currentIndex < lessons.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setShowQuestions(false);
      }
    }
  };

  const handleLessonSelect = (index: number) => {
    setCurrentIndex(index);
    setShowQuestions(false);
    setIsDropdownOpen(false);
  };

  return (
    <div className="h-full flex flex-col bg-gray-200 text-white text-center rounded-lg shadow relative">
      <Toaster />

      <DropdownLessons lessons={lessons} currentIndex={currentIndex} isOpen={isDropdownOpen} onToggle={() => setIsDropdownOpen((prev) => !prev)} onSelect={handleLessonSelect} />

      <div className="flex-1 relative pt-6 px-8 text-black bg-white text-left font-mono rounded-xl overflow-auto">
        {loading && <p className="text-center text-black text-lg font-mono">Carregando lições...</p>}

        {error && <p className="text-center text-red-500 font-mono">Erro ao carregar as lições.</p>}

        {currentLesson && !loading && !error && <>{!showQuestions ? <LessonContent lesson={currentLesson} /> : <QuestionPanel questions={currentLesson.questions ?? []} />} </>}
      </div>

      <div className="absolute bottom-4 right-4 flex gap-2">
        <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-large" type="button" style={{ padding: "10px 10px" }} onClick={handlePrev} disabled={currentIndex === 0 && !showQuestions}>
          <ArrowLeft size={24} />
        </Button>
        <Button btn="btn" btnType="btn-gradient-2" font="font-mono" text="text-large" type="button" style={{ padding: "10px 10px" }} onClick={handleNext} disabled={currentIndex === lessons.length - 1 && showQuestions}>
          <ArrowRight size={24} />
        </Button>
      </div>
    </div>
  );
}
