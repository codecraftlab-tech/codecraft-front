import { useState } from "react";
import { SearchBar } from "@/components/common/SearchBar";
import { Sidebar } from "@/components/common/Sidebar/Sidebar";
import bgImage from "@/assets/images/particles-bg.png";
import { ArrowUp } from "lucide-react";
import { useTrails } from "@/hooks/useTrails";
import { Loading } from "@/components/common/Loading";
import { TrailCard } from "@/components/Trail/TrailCard";
import cabecaCamaleao from "@/assets/images/cabeca-camaleao.png";
import { Link } from "react-router-dom";

export function Trails() {
  const { trails, loading } = useTrails();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [startIndex, setStartIndex] = useState(0);
  const itemsPerPage = 3;
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const handleSelect = (index: number) => {
    setSelectedIndex(index === selectedIndex ? null : index);
  };

  const handlePrev = () => {
    setStartIndex((prev) => Math.max(prev - itemsPerPage, 0));
  };

  const handleNext = () => {
    setStartIndex((prev) => Math.min(prev + itemsPerPage, trails.length - itemsPerPage));
  };

  if (loading) {
    return <Loading color="#ffffff" />;
  }

  const visibleTrails = trails.slice(startIndex, startIndex + itemsPerPage);
  const selectedTrail = selectedIndex !== null ? visibleTrails[selectedIndex] : null;

  return (
    <div className="min-h-screen flex bg-cover bg-center" style={{ backgroundImage: `url(${bgImage})` }}>
      <div className="shadow-md fixed h-full z-10">
        <Sidebar />
      </div>

      <div className="flex-1 ml-35 px-6">
        <header className="py-4 shadow-sm mb-18 border-b border-gray-200 flex justify-end w-full">
          <div className="w-md">
            <SearchBar />
          </div>
        </header>

        <div className="mt-20 flex flex-col items-center justify-center text-center">
          <h1 className="text-5xl font-bold text-white font-mono">Explorar trilhas</h1>
          <p className="text-[16px] text-white mt-3 font-inter">Escolha por onde quer começar!</p>

          <div className="mt-12 flex items-center justify-center gap-6 flex-wrap relative">
            <button
              onClick={handlePrev}
              disabled={startIndex === 0}
              className={`p-3 rounded-full text-white shadow-md transition-all duration-300 transform cursor-pointer hover:scale-110
    ${startIndex === 0 ? "opacity-50 cursor-not-allowed hover:scale-100" : ""}`}
              aria-label="Anterior"
              style={{
                backgroundImage: "linear-gradient(90deg, #1f64bf, #39bfa7)",
              }}
            >
              <ArrowUp className="w-5 h-5 transform rotate-[270deg]" />
            </button>

            {visibleTrails.map((trail, index) => (
              <TrailCard key={trail.id} trail={trail} isSelected={selectedIndex === index} onClick={() => handleSelect(index)} onHover={() => setHoveredIndex(index)} onLeave={() => setHoveredIndex(null)} />
            ))}

            <button
              onClick={handleNext}
              disabled={startIndex + itemsPerPage >= trails.length}
              className={`p-3 rounded-full text-white shadow-md transition-all duration-300 transform cursor-pointer hover:scale-110
    ${startIndex + itemsPerPage >= trails.length ? "opacity-50 cursor-not-allowed hover:scale-100" : ""}`}
              aria-label="Próximo"
              style={{
                backgroundImage: "linear-gradient(90deg, #39BFA7, #F27B13)",
              }}
            >
              <ArrowUp className="w-5 h-5 transform rotate-90" />
            </button>
          </div>

          <div className="mt-16 flex justify-center px-6 w-full gap-8">
            <img className="w-36 h-36 object-contain" src={cabecaCamaleao} alt="cabeca camaleao" />
            <div className="relative bg-[#F2F2F2] rounded-[15px] w-full max-w-2xl p-6 text-center flex flex-col items-center justify-center">
              <p className="text-base text-black font-mono font-bold leading-relaxed">{hoveredIndex !== null ? visibleTrails[hoveredIndex].description : "Aprenda a criar interfaces modernas e interativas para a web. Escolha uma trilha acima para saber mais!"}</p>
              <div className="absolute left-[-12px] bottom-1 -translate-y-1/2 w-0 h-0 border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent border-r-[12px] border-r-[#F2F2F2]"></div>
              <Link
                to={selectedTrail ? `/trail/${selectedTrail.id}` : "#"}
                className={`absolute mt-40 px-8 py-2 rounded-full text-white font-mono text-xl font-extrabold  ${selectedTrail ? "bg-gradient-to-r from-sky-500 to-teal-400" : "bg-gray-400 cursor-not-allowed"}`}
                onClick={(e) => {
                  if (!selectedTrail) e.preventDefault();
                }}
              >
                Começar Jornada
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
