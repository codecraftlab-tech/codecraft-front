import { useLocation } from "react-router-dom";
import { SearchBar } from "@/components/common/SearchBar";
import { Sidebar } from "@/components/common/Sidebar/Sidebar";
import bgImage from "@/assets/images/particles-bg.png";
import livrosCamaleao from "@/assets/icons/livros-camaleao-SVG.svg";
import CabeçaCamaleão from "@/assets/images/cabeca-camaleao.png";
import Seta from "@/assets/icons/Sharktooth.svg"

const LEVEL_NAMES: { [key: number]: string } = {
    1: "Iniciante",
    2: "Básico",
    3: "Intermediário",
    4: "Avançado",
    5: "Especialista", // Use o máximo que seu sistema permitir
};

export function LevelingResult() {

    const location = useLocation();
    const finalLevel = location.state?.finalLevel || 1;
    const correctCount = location.state?.correctCount || 0;

    const levelName = LEVEL_NAMES[finalLevel] || "Desconhecido";

    return (
        <div
            className="min-h-screen flex bg-cover bg-center"
            style={{ backgroundImage: `url(${bgImage})` }}
        >
            {/* SIDEBAR */}
            <div className="shadow-md fixed h-full z-10">
                <Sidebar />
            </div>

            {/* CONTEÚDO PRINCIPAL */}
            <div className="flex-1 ml-35 px-6">

                {/* HEADER COM PESQUISA */}
                <header className="py-4 shadow-sm mb-10 border-b border-gray-200 flex justify-end w-full">
                    <div className="w-md">
                        <SearchBar />
                    </div>
                </header>

                {/* ÁREA CENTRAL */}
                <div className="flex flex-col items-center justify-center text-center mt-12 ">
                    <h1 className="text-5xl font-bold text-white font-mono">
                        Teste de nivelamento
                    </h1>
                    <p className="text-lg text-white mt-2 font-inter">
                        Parabéns! Você finalizou o teste de nivelamento!
                    </p>

                    {/* CARD DO NÍVEL */}
                    <div className="w-[366px] h-[466px] flex-shrink-0 rounded-[15px] p-1 mt-[50px] mb-[50px]"
                        style={{ background: "linear-gradient(45deg, #F27B13, #39BFA7, #1F64BF)" }}>
                        <div className="flex flex-col items-center justify-center w-full h-full bg-[#F2F2F2] rounded-[14px] py-8 px-4">
                            <img src={livrosCamaleao} alt="Nível" className="w-80 h-80 object-contain" />
                            {/* NÍVEL DINÂMICO AQUI */}
                            <p className="text-2xl font-bold font-mono text-[32px] text-[#39BFA7] mt-6">{levelName}</p>
                        </div>
                    </div>

                    <div className="relative flex items-center justify-center w-full max-w-[900px] mb-[75px]">
                        {/* Cabeça do camaleão */}
                        <img
                            src={CabeçaCamaleão}
                            alt="Cabeça do camaleão"
                            className="absolute -left-[175px] top-12 w-[146.696px] h-[144px] object-contain"
                        />

                        {/* Balão de fala */}
                        <div className="relative w-[848px] h-[164px] bg-[#F2F2F2] rounded-[15px] p-6 shadow-md flex items-center justify-center">
                            <p className="text-center font-mono text-[20px] font-bold leading-normal">
                                <span className="text-[#1F64BF] font-bold">
                                    {/* TEXTO DINÂMICO AQUI */}
                                    Você desbloqueou o nível {levelName}!
                                </span>{" "}
                                Preparamos uma trilha personalizada com conteúdos e desafios feitos
                                sob medida para o seu momento de aprendizado.
                            </p>

                            {/* Seta */}
                            <img
                                src={Seta}
                                alt="Seta"
                                className="absolute -left-[12px] bottom-5"
                            />
                        </div>

                        {/* BOTÃO CTA*/}
                        <button
                            className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 w-[280px] h-[55px] rounded-[50px] bg-gradient-to-r from-[#1F64BF] to-[#39BFA7] text-white text-[20px] font-semibold"
                            style={{
                                backgroundImage: "linear-gradient(90deg, #1f64bf, #39bfa7)",
                            }}
                        >
                            Começar Jornada
                        </button>
                    </div>







                </div>
            </div>
        </div>
    );
}