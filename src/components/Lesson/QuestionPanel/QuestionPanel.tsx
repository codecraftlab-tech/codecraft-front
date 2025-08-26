import { Lesson } from "@/interfaces/LessonPanelProps";
import { useState } from "react";
import toast from "react-hot-toast";

export function QuestionPanel({ questions }: { questions: Lesson["questions"] }) {
  const [selectedAnswers, setSelectedAnswers] = useState<{ [questionId: string]: string }>({});

  const handleSelect = (question: Lesson["questions"][0], answerId: string) => {
    setSelectedAnswers((prev) => ({ ...prev, [question.id]: answerId }));

    const answer = question.answers.find((a) => a.id === answerId);

    if (answer?.isCorrect) {
      toast.success("Resposta correta!");
    } else {
      toast.error("Resposta incorreta.");
    }
  };

  return (
    <div className="mt-6">
      <h3 className="text-heading-5 font-bold mt-8">❓ Questões</h3>

      {questions?.length > 0 ? (
        <ul className="space-y-6 mt-4">
          {questions.map((question, qIdx) => {
            const selectedAnswerId = selectedAnswers[question.id];

            return (
              <li key={question.id} className="bg-gray-100 p-4 rounded-xl text-black">
                <p className="font-bold mb-2">
                  {qIdx + 1}. {question.statement}
                </p>

                <ul className="space-y-2 ml-4">
                  {question.answers.map((answer) => {
                    const isSelected = selectedAnswerId === answer.id;

                    return (
                      <li key={answer.id} className={`flex items-center gap-2 p-1 rounded cursor-pointer transition ${isSelected ? (answer.isCorrect ? "bg-green-100 text-green-800 font-semibold" : "bg-red-100 text-red-800 font-semibold") : "hover:bg-gray-200"}`} onClick={() => handleSelect(question, answer.id)}>
                        <input type="radio" name={`question-${question.id}`} checked={isSelected} readOnly />
                        <span>{answer.text}</span>
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="text-gray-500 mt-2 italic">Nenhuma questão disponível para esta lição.</p>
      )}
    </div>
  );
}
