import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useQuestions } from "@/hooks/useQuestions";
import { Question } from "@/interfaces/Question";
import { Loading } from "@/components/common/Loading";
import { QuestionPanelProps } from "@/interfaces/QuestionPanelProps";

export function QuestionPanel({ questionIds, onQuestionSelect }: QuestionPanelProps) {
  const { questions, loading } = useQuestions(questionIds);
  const [shuffledQuestions, setShuffledQuestions] = useState<Question[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [questionId: string]: string }>({});

  useEffect(() => {
    if (questions && questions.length > 0) {
      const newShuffledQuestions = questions.map((question) => ({
        ...question,
        answersPage: {
          ...question.answersPage,
          content: [...question.answersPage.content].sort(() => Math.random() - 0.5),
        },
      }));
      setShuffledQuestions(newShuffledQuestions);
    }
  }, [questions]);

  const handleSelect = (question: Question, answerId: string) => {
    if (selectedAnswers[question.id]) return;

    setSelectedAnswers((prev) => ({ ...prev, [question.id]: answerId }));
    onQuestionSelect?.(question.id);

    const answer = question.answersPage.content.find((a) => a.id === answerId);
    if (answer?.isCorrect) toast.success("Resposta correta!");
    else toast.error("Resposta incorreta.");
  };

  function getAnswerClass(isSelected: boolean, isCorrect: boolean, isDisabled: boolean) {
    if (isSelected) {
      return isCorrect ? "bg-[#9CD941] font-semibold" : "bg-[#EF9A9A] font-semibold";
    }
    if (isDisabled) {
      return "bg-[#A3C2F3] opacity-70";
    }
    return "bg-[#A3C2F3] hover:opacity-80";
  }

  if (loading) return <Loading color="#39BFA7" />;

  if (!shuffledQuestions || shuffledQuestions.length === 0) {
    return (
      <div className="mt-6">
        <p className="text-gray-500 mt-2 italic">Nenhuma questão disponível.</p>
      </div>
    );
  }

  return (
    <div className="mt-6">
      <ul className="space-y-6">
        {shuffledQuestions.map((q, idx) => {
          const selected = selectedAnswers[q.id];
          return (
            <li key={q.id} className="relative bg-white p-6 rounded-lg">
              <span className="absolute top-2 right-2 text-xl text-[#F27B13] font-inter">
                {idx + 1}/{shuffledQuestions.length}
              </span>
              <p className="font-mono font-bold text-3xl mt-14 mb-8">{q.statement}</p>
              <ul className="space-y-2">
                {q.answersPage.content.map((a, index) => {
                  const isSelected = selected === a.id;
                  const isCorrect = a.isCorrect;
                  const isDisabled = !!selected && !isSelected;
                  const letter = String.fromCharCode(65 + index);
                  return (
                    <li key={a.id} className={`flex items-center p-4 font-inter text-xl rounded-sm cursor-pointer transition ${getAnswerClass(isSelected, isCorrect, isDisabled)}`} onClick={() => !selected && handleSelect(q, a.id)}>
                      <span className="text-black">
                        {letter}) {a.content}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
