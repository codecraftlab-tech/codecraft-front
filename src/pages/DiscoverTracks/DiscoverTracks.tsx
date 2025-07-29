import { useState } from "react";
import { Link } from "react-router-dom";
import { SearchBar } from "@/components/common/SearchBar";
import { Sidebar } from "@/components/common/Sidebar/Sidebar";
import bgImage from "@/assets/images/particles-bg.png";
import livrosCamaleao from "@/assets/icons/livros-camaleao-SVG.svg";
import { ArrowUp } from "lucide-react";
import { useUser } from "@/hooks/useUser";

export function DiscoverTracks() {
  const { user } = useUser();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleSelect = (index: number) => {
    setSelectedIndex(index === selectedIndex ? null : index);
  };

  const trails = [
    { name: "Trilha Front-end", img: livrosCamaleao },
    { name: "Trilha Back-end", img: livrosCamaleao, link: "/selectcourse" },
    { name: "Trilha Mobile", img: livrosCamaleao },
  ];

  return (
    <div className="min-h-screen flex bg-cover bg-center" style={{ backgroundImage: `url(${bgImage})` }}>
      <div className="shadow-md fixed h-full">
        <Sidebar user={user} />
      </div>

      <div className="flex-1 ml-35 px-6">
        <header className="py-4 shadow-sm mb-18 border-b border-gray-200 flex justify-end w-full">
          <div className="w-md">
            <SearchBar />
          </div>
        </header>

        <div className="mt-20 flex flex-col items-center justify-center text-center">
          <h1 className="text-5xl font-bold text-white font-mono">Explorar trilhas</h1>
          <p className="text-[16px] text-white mt-3 font-inter">escolha por onde quer começar</p>

          <div className="mt-12 flex items-center justify-center gap-6 flex-wrap relative">
            <button
              className="p-3 rounded-full text-white shadow-md transition-all duration-300 transform cursor-pointer hover:scale-110"
              aria-label="Anterior"
              style={{
                backgroundImage: "linear-gradient(90deg, #1f64bf, #39bfa7)",
              }}
            >
              <ArrowUp className="w-5 h-5 transform rotate-[270deg]" />
            </button>

            {trails.map((trail, index) => {
              const isSelected = selectedIndex === index;

              const card = (
                <div
                  key={index}
                  className={`w-76 h-96 rounded-xl p-[2px] cursor-pointer transition-all`}
                  onClick={() => handleSelect(index)}
                  style={{
                    background: isSelected ? "linear-gradient(45deg, #F27B13, #39BFA7, #1F64BF)" : "white",
                  }}
                >
                  <div className="flex flex-col items-center justify-between w-full h-full bg-[#F2F2F2] rounded-[10px] py-8 px-4">
                    <img src={trail.img} alt={trail.name} className="w-56 h-56 object-contain" />
                    <p className={`text-xl font-semibold font-mono transition-colors ${isSelected ? "text-[#39BFA7]" : "text-black"}`}>
                      {trail.name}
                    </p>
                  </div>
                </div>
              );

              return trail.link ? (
                <Link key={index} to={trail.link}>
                  {card}
                </Link>
              ) : (
                card
              );
            })}

            <button
              className="p-3 rounded-full text-white shadow-md transition-all duration-300 transform cursor-pointer hover:scale-110"
              aria-label="Próximo"
              style={{
                backgroundImage: "linear-gradient(90deg, #39BFA7, #F27B13)",
              }}
            >
              <ArrowUp className="w-5 h-5 transform rotate-90" />
            </button>
          </div>

          <div className="mt-16 flex justify-center px-6 w-full">
            <div className="bg-[#F2F2F2] rounded-[15px] w-full max-w-5xl p-6 text-center">
              <p className="text-base text-black font-mono font-bold leading-relaxed">
                Aprenda a criar interfaces modernas e interativas para a web. Nesta trilha, você vai dominar HTML, CSS e JavaScript,
                além de explorar bibliotecas como React para construir sites responsivos, acessíveis e dinâmicos.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
