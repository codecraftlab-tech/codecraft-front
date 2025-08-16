import { useState } from "react";
import { SearchBar } from "@/components/common/SearchBar";
import { Sidebar } from "@/components/common/Sidebar/Sidebar";
import bgImage from "@/assets/images/particles-bg.png";
import vidasIcon from "@/assets/images/heart.png";
import checkIcon from "@/assets/images/check.png";
import { ArrowUp } from "lucide-react";
import { useUser } from "@/hooks/useUser";
import "./Leveling.css";

interface Question {
    question: string;
    options: string[];
    correctIndex?: number;
}

export function Leveling() {
    const { user } = useUser();
    const [answers, setAnswers] = useState<{ [key: number]: number | null }>({});
    //const [progress, setProgress] = useState(100);

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [correctCount, setCorrectCount] = useState(0);
    const [lives, setLives] = useState(3);

    const questions: Question[] = [
        {
            question: "O que significa HTML?",
            options: [
                "Hyper Trainer Marking Language",
                "Hyper Text Markup Language",
                "Hyper Text Marketing Language",
                "Home Tool Markup Language",
                "Homer Tratante Marge Louca",
            ],
            correctIndex: 1,
        },
        {
            question: "Qual é a função do CSS?",
            options: [
                "Estilizar elementos HTML",
                "Criar banco de dados",
                "Executar código backend",
                "Gerar imagens",
                "Dificultar",
            ],
            correctIndex: 0,
        },
    ];

    const handleAnswer = (qIndex: number, optionIndex: number) => {

        if (answers[qIndex] !== undefined) return;


        setAnswers((prev) => ({
            ...prev,
            [qIndex]: optionIndex,
        }));

        if (questions[qIndex].correctIndex === optionIndex) {
            setCorrectCount((prev) => prev + 1);
        } else {
            setLives((prev) => Math.max(prev - 1, 0))
        }

        setTimeout(() => {
            if (currentQuestion + 1 < questions.length) {
                setCurrentQuestion(currentQuestion + 1);
            }
        }, 300);
    };

    const totalAnswered = Object.keys(answers).length;
    const progress = ((Object.keys(answers).length) / questions.length) * 100;

    return (
        <div
            className="min-h-screen flex bg-cover bg-center"
            style={{ backgroundImage: `url(${bgImage})` }}
        >
            {/* SIDEBAR FIXA */}
            <div className="shadow-md fixed hfull z-20">
                <Sidebar user={user} />
            </div>

            {/* CONTEÚDO PRINCIPAL */}
            <div className="flex-1 ml-40 flex flex-col">
                {/* HEADER COM ÁREA DE PESQUISA */}
                <header className="py-4 shadow-sm mb-6 border-b border-gray-200 flex justify-end w-full">
                    <div className="w-md">
                        <SearchBar />
                    </div>
                </header>

                {/* ÁREA BRANCA PRINCIPAL */}
                <div
                    className="relative flex-1 wfull mt-4 p-0 flex flex-col overflow-y-auto"
                    style={{
                        backgroundColor: "#F2F2F2",
                        borderTopLeftRadius: "25px",
                    }}
                >
                    {/* TOPO COM SETA E TÍTULO */}
                    <div
                        className="sticky top-0 left-0 w-full flex items-center px-6 space-x-3 z-10"
                        style={{
                            height: "12%",
                            backgroundColor: "#D9D9D94D",
                            borderTopLeftRadius: "25px",
                        }}
                    >
                        <ArrowUp
                            className="text-black w-8 h-8 cursos-pointer"
                            style={{ transform: "rotate(-90deg)" }}
                            onClick={() => window.history.back()}
                        />
                        <h1 className="text-[40px] font-semibold text-black">
                            Teste de Nivelamento
                        </h1>
                    </div>


                    {/* LINHA CINZA DE SEPARAÇÃO */}
                    <div
                        className="sticky left-0 w-full z-10"
                        style={{
                            height: "60px",
                            backgroundColor: "#D9D9D9B3",
                        }}
                    />

                    <div className="leveling-container" >

                        {/* BARRA DE PROGRESSO */}
                        <div className="progress-container">

                            <div className="progress-item">
                                <img src={checkIcon} alt="Check" className="progress-icon" />
                                <span className="progress-text"> {correctCount} </span>
                            </div>

                            <div className="progress-bar">
                                <div
                                    className="progress-fill"
                                    style={{ width: `${progress}%` }}
                                >

                                </div>
                            </div>

                            <div className="progress-item">
                                <img src={vidasIcon} alt="Coração" className="progress-icon" />
                                <span className="progress-text"> x{lives} </span>
                            </div>
                        </div>

                    </div>

                    {/* ÁREA DAS PERGUNTAS */}
                    <div className="p-8 flex justify-center">
                        <div className="w-full">
                            {questions[currentQuestion] && (
                                <div //key={qIndex}
                                    className="mb-8 p-6 rounded-lg"
                                >
                                    <p
                                        className="mb-6 text-black"
                                        style={{
                                            fontFamily: '"JetBrains Mono", monospace',
                                            fontSize: "32px",
                                            fontWeight: 700,
                                            lineHeight: "normal"
                                        }}
                                    >
                                        {questions[currentQuestion].question}
                                    </p>

                                    <div className="flex flex-col gap-3">
                                        {questions[currentQuestion].options.map((opt, optIndex) => {
                                            const isSelected = answers[currentQuestion] === optIndex;
                                            const isCorrect =
                                                answers[currentQuestion] !== undefined &&
                                                optIndex === questions[currentQuestion].correctIndex;
                                            const isWrong =
                                                isSelected && optIndex !== questions[currentQuestion].correctIndex;

                                            let bgColor = "#A3C2F3"; //cor padrão
                                            if (isCorrect) bgColor = "#9CD941" //verde
                                            if (isWrong) bgColor = "#EF9A9A"; //vermelho

                                            return (
                                                <button
                                                    key={optIndex}
                                                    onClick={() => handleAnswer(currentQuestion, optIndex)}
                                                    disabled={answers[currentQuestion] !== undefined}
                                                    className={`w-full h-[72px] shrink-0 rounded-[5px] text-left px-4 flex items-center transition-[transform,box-shadow] hover:scale-[1.005] focus:outline-none`}
                                                    style={{
                                                        background: bgColor,
                                                        color: "#000",
                                                        fontFamily: "Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
                                                        fontSize: "20px",
                                                        fontWeight: 400,
                                                        lineHeight: "normal",
                                                    }}
                                                >
                                                    {opt}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}