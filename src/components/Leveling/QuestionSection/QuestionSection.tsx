import { Alternative } from "@/interfaces/Alternative";
import { QuestionSectionProps } from "@/interfaces/QuestionSectionProps";
import { useEffect, useState } from "react";

export function QuestionSection({ question, selectedAnswerId, onAnswer }: QuestionSectionProps) {
  const [shuffledAlternatives, setShuffledAlternatives] = useState<Alternative[]>([]);

  useEffect(() => {
    if (question && question.alternatives) {
      const shuffled = [...question.alternatives].sort(() => Math.random() - 0.5);
      setShuffledAlternatives(shuffled);
    }
  }, [question]);

  const getAnswerClass = (altId: string, isCorrect: boolean) => {
    if (!selectedAnswerId) return "bg-[#A3C2F3] hover:opacity-80 cursor-pointer";

    if (selectedAnswerId === altId) return isCorrect ? "bg-[#9CD941] font-semibold" : "bg-[#EF9A9A] font-semibold";

    if (!question.alternatives.find((alt) => alt.id === selectedAnswerId)?.isCorrect && isCorrect) {
      return "bg-[#9CD941] font-semibold";
    }

    return "bg-[#A3C2F3] opacity-70 cursor-not-allowed";
  };

  return (
    <ul className="space-y-6">
      <li className="relative bg-white p-6 rounded-lg">
        <p className="font-mono font-bold text-3xl mt-2 mb-6">{question.statament}</p>
        <ul className="space-y-2">
          {shuffledAlternatives.map((alt, index) => {
            const isCorrect = alt.isCorrect;
            const altClass = getAnswerClass(alt.id, isCorrect);
            const letter = String.fromCharCode(65 + index);
            return (
              <li key={alt.id} className={`flex items-center p-4 font-inter text-xl rounded-sm transition ${altClass}`} onClick={() => !selectedAnswerId && onAnswer(alt.id, isCorrect)}>
                <span className="text-black">
                  {letter}) {alt.text}
                </span>
              </li>
            );
          })}
        </ul>
      </li>
    </ul>
  );
}
