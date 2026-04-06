import { useState, useEffect } from "react";
import { SearchBar } from "@/components/common/SearchBar";
import { Sidebar } from "@/components/common/Sidebar/Sidebar";
import bgImage from "@/assets/images/particles-bg.png";
import { ArrowUp } from "lucide-react";
import { useLevelingQuestions } from "@/hooks/useLevelingQuestions";
import { useParams, useNavigate } from "react-router-dom";
import { ProgressStatus } from "@/components/Leveling/ProgressStatus";
//import { TestFinishedModal } from "@/components/Leveling/TestFinishedModal";
import { QuestionSection } from "@/components/Leveling/QuestionSection";
import { Loading } from "@/components/common/Loading";
import { ExitConfirmModal } from "@/components/Leveling/ExitConfirmModal";


export function Leveling() {
  const [correctCount, setCorrectCount] = useState(0);
  const [lives, setLives] = useState(3);
  const [level, setLevel] = useState(1);
  const [levelCorrectCount, setLevelCorrectCount] = useState(0);
  const [testFinished, setTestFinished] = useState(false);
  const [selectedAnswerId, setSelectedAnswerId] = useState<string | null>(null);
  const [showExitModal, setShowExitModal] = useState(false);
  const { id } = useParams<{ id: string }>();
  const { question, loading, error, fetchQuestion } = useLevelingQuestions(id!, level);
  const navigate = useNavigate();

  const TOTAL_LEVELS = 4;
  const REQUIRED_CORRECT_PER_LEVEL = 3;
  const TOTAL_CORRECTS_TO_FINISH = TOTAL_LEVELS * REQUIRED_CORRECT_PER_LEVEL;

  useEffect(() => {
    setLevelCorrectCount(0);
    setSelectedAnswerId(null);
    
  }, [level]);

  const handleFinishTest = (finalLevel: number, finalCorrectCount: number) => {
    navigate("/leveling-result", {
      state: {
        finalLevel: finalLevel,
        correctCount: finalCorrectCount,
        courseId: id, 
      }
    });
  };

  const handleAnswer = (altId: string, isCorrect: boolean) => {
    if (testFinished || !question || selectedAnswerId) return;

    setSelectedAnswerId(altId);

    if (isCorrect) {
      setCorrectCount((prev) => prev + 1);
      setLevelCorrectCount((prev) => prev + 1);
    } else {
      setLives((prev) => {
        const updatedLives = prev - 1;
        if (updatedLives <= 0){
          handleFinishTest(level, correctCount);
          setTestFinished(true);
        } 
        return updatedLives;
      });
    }

    setTimeout(() => {
      if (testFinished) return;

      if (levelCorrectCount + (isCorrect ? 1 : 0) >= REQUIRED_CORRECT_PER_LEVEL) {
        if (level < TOTAL_LEVELS) {
          setLevel((prev) => prev + 1);
        } else {
          handleFinishTest(level + 1, correctCount + (isCorrect ? 1 : 0));
          setTestFinished(true);
        }
      } else {
        setSelectedAnswerId(null);
        fetchQuestion();
      }
    }, 500);
  };

  return (
    <div className="min-h-screen flex bg-cover bg-center" style={{ backgroundImage: `url(${bgImage})` }}>
      <div className="shadow-md fixed h-full z-20">
        <Sidebar />
      </div>

      <div className="flex-1 ml-40 flex flex-col">
        <header className="py-4 shadow-sm mb-6 border-b border-gray-200 flex justify-end w-full">
          <div className="w-md">
            <SearchBar />
          </div>
        </header>

        <div className="relative flex-1 w-full flex flex-col overflow-y-auto bg-white rounded-tl-[25px]">
          <div className="sticky top-0 left-0 w-full mt-4 flex items-center px-6 space-x-3 z-10 rounded-tl-[25px]">
            <ArrowUp className="text-black w-8 h-8 cursor-pointer rotate-[-90deg]" onClick={() => setShowExitModal(true)} />
            <h1 className="text-[40px] font-mono font-extrabold text-black ">Teste de Nivelamento</h1>
          </div>
          <div className="mt-4 h-[6%] bg-[#D9D9D94D]"></div>

          <ProgressStatus correctCount={correctCount} lives={lives} totalCorrects={TOTAL_CORRECTS_TO_FINISH} />

          {loading && <Loading color="#39BFA7" />}
          {error && <p className="text-center mt-6 text-red-500">{error}</p>}
          <div className="px-4">{!testFinished && question && !loading && <QuestionSection question={question} selectedAnswerId={selectedAnswerId} onAnswer={(altId, isCorrect) => handleAnswer(altId, isCorrect)} />}</div>

          <ExitConfirmModal isOpen={showExitModal} onClose={() => setShowExitModal(false)} />
        </div>
      </div>
    </div>
  );
}
