import { useState } from "react";
import toast from "react-hot-toast";
import { useQuestions } from "@/hooks/useQuestions";
import { Question } from "@/interfaces/Question";
import { Loading } from "@/components/common/Loading";

export function QuestionPanel({ questionIds }: { questionIds: string[] }) {
  const { questions, loading } = useQuestions(questionIds);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [questionId: string]: string }>({});

  const handleSelect = (question: Question, answerId: string) => {
    setSelectedAnswers((prev) => ({ ...prev, [question.id]: answerId }));

    const answer = question.answersPage.content.find((a) => a.id === answerId);
    if (answer?.isCorrect) {
      toast.success("Resposta correta!");
    } else {
      toast.error("Resposta incorreta.");
    }
  };

  if (loading) return <Loading color="#39BFA7" />;

  return (
    <div className="mt-6">
      <h3 className="text-heading-5 font-bold mt-8">❓ Questões</h3>
      {questions.length === 0 ? (
        <p className="text-gray-500 mt-2 italic">Nenhuma questão disponível.</p>
      ) : (
        <ul className="space-y-6 mt-4">
          {questions.map((q, idx) => {
            const selected = selectedAnswers[q.id];
            return (
              <li key={q.id} className="bg-gray-100 p-4 rounded-xl text-black">
                <p className="font-bold mb-2">
                  {idx + 1}. {q.statement}
                </p>
                <ul className="space-y-2 ml-4">
                  {q.answersPage.content.map((a) => (
                    <li key={a.id} className={`flex items-center gap-2 p-1 rounded cursor-pointer transition ${selected === a.id ? (a.isCorrect ? "bg-green-100 text-green-800 font-semibold" : "bg-red-100 text-red-800 font-semibold") : "hover:bg-gray-200"}`} onClick={() => handleSelect(q, a.id)}>
                      <input type="radio" name={`question-${q.id}`} checked={selected === a.id} readOnly />
                      <span>{a.content}</span>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
