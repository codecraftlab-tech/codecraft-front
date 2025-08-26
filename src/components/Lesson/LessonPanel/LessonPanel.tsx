import { Button } from "@/components/common/Button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Toaster } from "react-hot-toast";
import { LessonContent } from "../LessonContent";
import { LessonPanelProps } from "@/interfaces/LessonPanelProps";

export function LessonPanel({ lesson, onPrevLesson, onNextLesson, disablePrev, disableNext }: LessonPanelProps) {
  return (
    <div className="h-full flex flex-col bg-gray-200 text-white text-center rounded-lg shadow relative">
      <Toaster />

      <div className="flex-1 relative pt-6 px-8 text-black bg-white text-left font-mono rounded-xl overflow-auto">{lesson ? <LessonContent lesson={lesson} /> : <p className="text-center text-gray-500 font-mono">Nenhuma lição disponível nesta unidade.</p>}</div>

      <div className="absolute bottom-4 right-4 flex gap-2">
        <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-large" type="button" style={{ padding: "10px 10px" }} onClick={onPrevLesson} disabled={disablePrev}>
          <ArrowLeft size={24} />
        </Button>
        <Button btn="btn" btnType="btn-gradient-2" font="font-mono" text="text-large" type="button" style={{ padding: "10px 10px" }} onClick={onNextLesson} disabled={disableNext}>
          <ArrowRight size={24} />
        </Button>
      </div>
    </div>
  );
}
