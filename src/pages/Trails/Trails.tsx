import { useState } from "react";
import { SearchBar } from "@/components/common/SearchBar";
import { Sidebar } from "@/components/common/Sidebar/Sidebar";
import bgImage from "@/assets/images/particles-bg.png";
import { ArrowUp } from "lucide-react";
import { useTrails } from "@/hooks/useTrails";
import { Loading } from "@/components/common/Loading";
import { TrailCard } from "@/components/Trail/TrailCard";
import cabecaCamaleao from "@/assets/images/cabeca-camaleao.png";
import { Link, useNavigate } from "react-router-dom";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { useEnrollment } from "@/hooks/useEnrollment";

import trilhaFront from "@/assets/images/front.png";
import trilhaBack from "@/assets/images/back.png";
import trilhaCloud from "@/assets/images/Cloud3.png";
import trilhaScience from "@/assets/images/data_science.png";

const trailImages = [
  trilhaBack,
  trilhaFront,
  trilhaScience,
  trilhaCloud,
];

export function Trails() {
  const { trails, loading } = useTrails();
  const { enrollInTrail } = useEnrollment();
  const navigate = useNavigate();
  const [selectedTrailId, setSelectedTrailId] = useState<string | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [maxSlide, setMaxSlide] = useState(0);
  const [loadingEnroll, setLoadingEnroll] = useState(false);

  const [sliderRef, slider] = useKeenSlider<HTMLDivElement>({
    slides: { perView: 3, spacing: 24 },
    mode: "free-snap",
    slideChanged(s) {
      setCurrentSlide(s.track.details.rel);
      setMaxSlide(s.track.details.maxIdx);
    },
    created(s) {
      setMaxSlide(s.track.details.maxIdx);
    },
  });

  const handleSelect = (trailId: string) => {
    setSelectedTrailId((prev) => (prev === trailId ? null : trailId));
  };

  if (loading) {
    return <Loading color="#ffffff" />;
  }

  const selectedTrail = selectedTrailId ? trails.find((t) => t.id === selectedTrailId) : null;
  const isFirst = currentSlide === 0;
  const isLast = currentSlide === maxSlide;

  const handleStartTrail = async (e: React.MouseEvent) => {
    if (!selectedTrail) {
      e.preventDefault();
      return;
    }

    e.preventDefault();
    setLoadingEnroll(true);

    try {
      await enrollInTrail(selectedTrail.id);
      navigate(`/trail/${selectedTrail.id}`);
    } catch {
    } finally {
      setLoadingEnroll(false);
    }
  };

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
          <div className="mt-12 flex items-center justify-center gap-6 relative w-full max-w-5xl">
            <button
              onClick={() => slider.current?.prev()}
              disabled={isFirst}
              className={`absolute left-[-50px] top-1/2 -translate-y-1/2 p-3 rounded-full text-white shadow-md transition-all duration-300 transform ${isFirst ? "opacity-40 cursor-not-allowed" : "cursor-pointer hover:scale-110"}`}
              aria-label="Anterior"
              style={{
                backgroundImage: "linear-gradient(90deg, #1f64bf, #39bfa7)",
              }}
            >
              <ArrowUp className="w-5 h-5 transform rotate-[270deg]" />
            </button>

            <div ref={sliderRef} className="keen-slider flex flex-row">
              {trails.map((trail, index) => (
                <div key={trail.id} className="keen-slider__slide relative flex justify-center">
                  <TrailCard
                    trail={{
                      ...trail,
                      // 2. PASSAR A IMAGEM CORRETA PARA O CARD
                      // Se houver mais de 4 trilhas, ele repetirá a imagem da primeira
                      img: trailImages[index % trailImages.length]
                    }}
                    isSelected={selectedTrailId === trail.id}
                    onClick={() => handleSelect(trail.id)}
                    onHover={() => setHoveredIndex(index)}
                    onLeave={() => setHoveredIndex(null)}
                  />
                </div>
              ))}
            </div>

            <button
              onClick={() => slider.current?.next()}
              disabled={isLast}
              className={`absolute right-[-50px] top-1/2 -translate-y-1/2 p-3 rounded-full text-white shadow-md transition-all duration-300 transform ${isLast ? "opacity-40 cursor-not-allowed" : "cursor-pointer hover:scale-110"}`}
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
              <p className="text-base text-black font-mono font-bold leading-relaxed">{selectedTrail ? selectedTrail.description : hoveredIndex !== null ? trails[hoveredIndex].description : "Aprenda a criar interfaces modernas e interativas para a web. Escolha uma trilha acima para saber mais!"}</p>
              <div className="absolute left-[-12px] bottom-1 -translate-y-1/2 w-0 h-0 border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent border-r-[12px] border-r-[#F2F2F2]"></div>
              <Link to={selectedTrail ? `/trail/${selectedTrail.id}` : "#"} className={`absolute mt-40 px-8 py-2 rounded-full text-white font-mono text-xl font-extrabold ${selectedTrail ? "bg-gradient-to-r from-sky-500 to-teal-400" : "bg-gray-400 cursor-not-allowed"}`} onClick={handleStartTrail}>
                {loadingEnroll ? "Matriculando..." : "Começar Jornada"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
