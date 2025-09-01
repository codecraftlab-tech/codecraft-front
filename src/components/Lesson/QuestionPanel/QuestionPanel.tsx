import { useState } from "react";
import toast from "react-hot-toast";
import { useQuestions } from "@/hooks/useQuestions";
import { Question } from "@/interfaces/Question";
import { Loading } from "@/components/common/Loading";

export function QuestionPanel({ questionIds }: { questionIds: string[] }) {
  const { questions, loading } = useQuestions(questionIds);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [questionId: string]: string }>({});

  const handleSelect = (question: Question, answerId: string) => {
    if (selectedAnswers[question.id]) return;

    setSelectedAnswers((prev) => ({ ...prev, [question.id]: answerId }));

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

  return (
    <div className="mt-6">
      {questions.length === 0 ? (
        <p className="text-gray-500 mt-2 italic">Nenhuma questão disponível.</p>
      ) : (
        <ul className="space-y-6">
          {questions.map((q, idx) => {
            const selected = selectedAnswers[q.id];
            return (
              <li key={q.id} className="relative bg-white p-6 rounded-lg">
                <span className="absolute top-2 right-2 text-xl text-[#F27B13] font-inter">
                  {idx + 1}/{questions.length}
                </span>

                <p className="font-mono font-bold text-3xl mt-14 mb-8">{q.statement}</p>

                <ul className="space-y-2">
                  {q.answersPage.content.map((a) => {
                    const isSelected = selected === a.id;
                    const isCorrect = a.isCorrect;
                    const isDisabled = !!selected && !isSelected; // se já respondeu e não é a escolhida

                    return (
                      <li
                        key={a.id}
                        className={`flex items-center gap-3 p-3 rounded-sm cursor-pointer transition ${getAnswerClass(isSelected, isCorrect, isDisabled)}`}
                        onClick={() => !selected && handleSelect(q, a.id)} // só deixa clicar se não respondeu ainda
                      >
                        <input
                          type="radio"
                          name={`question-${q.id}`}
                          checked={isSelected}
                          readOnly
                          disabled={!!selected} // desabilita o input quando já respondeu
                          className="accent-blue-500"
                        />
                        <span className="text-black">{a.content}</span>
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
