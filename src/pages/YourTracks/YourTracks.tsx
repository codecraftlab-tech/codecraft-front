import { SearchBar } from "@/components/common/SearchBar";
import { Button } from "@/components/common/Button";
import { Sidebar } from "@/components/common/Sidebar/Sidebar";
import bgImage from "@/assets/images/particles-bg.jpg";
import livrosCamaleao from "@/assets/icons/livros-camaleao-SVG.svg";
import pythonIcon from "@/assets/icons/python.svg";
import cuboapagado from "@/assets/icons/cuboapagado.png";
import unityIcon from "@/assets/icons/unity.png";
import cssicon from "@/assets/icons/CSS2.png";
import { ArrowUp } from "lucide-react";

export function YourTracks() {
 


  const handleLogOut = () => {
    console.log("continuar clicado");
  };

  const trails = [
    {
      name: "Front-end",
      img: livrosCamaleao,
      curso: "Javascript",
      modulo: "Módulo atual: filter ()",
      progresso: "2/6 lições",
      completude: 35,
    },
  ];

  return (
    <div className="min-h-screen flex bg-cover bg-center" style={{ backgroundImage: `url(${bgImage})` }}>
      <div className="shadow-md fixed h-full">
        <Sidebar />
      </div>

      <div className="flex-1 ml-35 px-6">
        <header className="py-4 shadow-sm mb-12 border-b border-gray-200 flex justify-end w-full">
          <div className="w-md">
            <SearchBar />
          </div>
        </header>

        <div className="flex justify-center">
          <div className="bg-[#F2F2F2] h-[15vh] w-full max-w-[100%] rounded-[10px] px-8 py-4 flex flex-col justify-center">
            <h2 className="text-3xl font-bold text-black font-mono">Trilhas</h2>
            <p className="text-base text-gray-700 mt-2 font-inter">
              Acompanhe aqui suas trilhas de estudos e avance no seu aprendizado de forma organizada!
            </p>
          </div>
        </div>

        <div className="mt-10 flex justify-center gap-6 px-4 w-full">
          <div className="w-1/2">
            <h3 className="text-white text-3xl font-bold text-center font-mono mb-4">Suas trilhas ativas</h3>

            <div className="relative w-full flex items-center justify-center">
              <button
                className="absolute left-[40px] p-3 rounded-full text-white shadow-md transition-all transform hover:scale-110"
                style={{ backgroundImage: "linear-gradient(90deg, #1f64bf, #39bfa7)" }}
              >
                <ArrowUp className="w-6 h-6 transform rotate-[270deg]" />
              </button>

              <div className="bg-[#F2F2F233] rounded-xl w-[70%] h-[50%] flex items-center justify-center px-6 py-6 shadow-md">
                {trails.map((trail, index) => (
                  <div key={index} className="flex w-full h-full items-center gap-6">
                    <img src={trail.img} alt={trail.name} className="w-[55%] h-auto object-contain" />
                    <div className="flex-1 flex flex-col justify-center">
                      <div className="flex items-baseline gap-2 mb-3">
                        <h4 className="text-2xl font-bold font-mono text-white">{trail.name}</h4>
                        <span className="text-sm text-white">({trail.completude}%)</span>
                      </div>
                      <p className="text-orange-400 font-inter mb-3" style={{ fontSize: 26 }}>
                        {trail.curso}
                      </p>
                      <p className="text-white font-inter mb-3" style={{ fontSize: 22 }}>
                        {trail.modulo}
                      </p>
                      <p className="text-white font-inter mb-6" style={{ fontSize: 16 }}>
                        progresso: {trail.progresso}
                      </p>
                      <Button
                        btn="btn"
                        btnType="btn-gradient"
                        font="font-mono"
                        text="text-small"
                        className="w-[50%] py-1 text-xs"
                        type="button"
                        onClick={handleLogOut}
                      >
                        Continuar
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              <button
                className="absolute right-[40px] p-3 rounded-full text-white shadow-md transition-all transform hover:scale-110"
                style={{ backgroundImage: "linear-gradient(90deg, #39BFA7, #F27B13)" }}
              >
                <ArrowUp className="w-6 h-6 transform rotate-90" />
              </button>
            </div>

            <div className="mt-12 mb-20">
              <h3 className="text-white text-3xl font-bold font-mono mb-2 text-left">Novas trilhas para você!</h3>
              <span
                className="text-[#F27B13] underline text-sm cursor-pointer mb-6 font-inter block text-left"
                role="button"
                tabIndex={0}
              >
                Ver todos
              </span>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white rounded-xl h-44 shadow-md flex items-center px-6 gap-6">
                  <img src={cuboapagado} alt="DevOps" className="w-36 h-36 object-contain" />
                  <div className="flex flex-col justify-center">
                    <h4 className="text-lg font-semibold font-mono text-gray-800">DevOps</h4>
                    <span className="text-sm text-gray-600 mb-3">145h</span>
                    <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-small" style={{ width: "50%", height: "40px" }} type="button">
                      Começar
                    </Button>
                  </div>
                </div>

                <div className="bg-white rounded-xl h-44 shadow-md flex items-center px-6 gap-6">
                  <img src={cuboapagado} alt="Jogos" className="w-36 h-36 object-contain" />
                  <div className="flex flex-col justify-center">
                    <h4 className="text-lg font-semibold font-mono text-gray-800">Jogos</h4>
                    <span className="text-sm text-gray-600 mb-3">89h</span>
                    <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-small" style={{ width: "50%", height: "40px" }} type="button">
                      Começar
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="w-1/2 flex flex-col">
            <h3 className="text-white text-3xl font-bold font-mono mb-2 text-left">Cursos matriculados</h3>
            <span className="text-[#F27B13] underline text-sm cursor-pointer mb-6 font-inter text-left" role="button" tabIndex={0}>
              Ver todos
            </span>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white rounded-xl h-32 shadow-md flex items-center px-4 gap-4">
                <img src={pythonIcon} alt="Python" className="w-20 h-20 object-contain" />
                <div className="flex flex-col justify-center">
                  <h4 className="text-lg font-semibold font-mono text-gray-800">Python</h4>
                  <span className="text-sm text-gray-600">48h</span>
                </div>
              </div>
              <div className="bg-white rounded-xl h-32 shadow-md flex items-center px-4 gap-4 justify-center text-gray-600 font-mono text-sm">
                inscreva-se em mais cursos
              </div>
              <div className="bg-white rounded-xl h-32 shadow-md flex items-center px-4 gap-4 justify-center text-gray-600 font-mono text-sm">
                inscreva-se em mais cursos
              </div>
              <div className="bg-white rounded-xl h-32 shadow-md flex items-center px-4 gap-4 justify-center text-gray-600 font-mono text-sm">
                inscreva-se em mais cursos
              </div>
            </div>

            <div className="mt-17 mb-20">
              <h3 className="text-white text-3xl font-bold font-mono mb-2 text-left">Cursos rápidos</h3>
              <span className="text-[#F27B13] underline text-sm cursor-pointer mb-6 font-inter block text-left" role="button" tabIndex={0}>
                Ver todos
              </span>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white rounded-xl h-44 shadow-md flex items-center px-6 gap-6">
                  <img src={unityIcon} alt="Unity" className="w-28 h-28 object-contain" />
                  <div className="flex flex-col justify-center">
                    <h4 className="text-lg font-semibold font-mono text-gray-800">Unity</h4>
                    <span className="text-sm text-gray-600 mb-3">30h</span>
                    <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-small" style={{ width: "50%", height: "40px" }} type="button">
                      Começar
                    </Button>
                  </div>
                </div>

                <div className="bg-white rounded-xl h-44 shadow-md flex items-center px-6 gap-6">
                  <img src={cssicon} alt="CSS2" className="w-28 h-28 object-contain" />
                  <div className="flex flex-col justify-center">
                    <h4 className="text-lg font-semibold font-mono text-gray-800">CSS2</h4>
                    <span className="text-sm text-gray-600 mb-3">20h</span>
                    <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-small" style={{ width: "50%", height: "40px" }} type="button">
                      Começar
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
