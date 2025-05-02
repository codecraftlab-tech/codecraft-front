import mascote from "../../../assets/images/MASCOTE.png";
import logo from "../../../assets/icons/Camaleão_Logo_SVG.svg";
import { Button } from "@/components/common/Button";

export function CallToAction() {
  return (
    <section
      data-testid="app-calltoaction"
      className="relative gradient-reverse py-30 md:py-25 mt-20"
    >
      <div className="absolute left-10 top-[-120px] md:top-[-250px] w-48 h-48 md:w-88 md:h-88">
        <img
          src={mascote}
          alt="Imagem esquerda"
          className="w-full h-full object-contain scale-x-[-1]"
        />
      </div>
      <div className="absolute right-30 top-[-61px] md:top-[-144px] w-24 h-24 md:w-56 md:h-56">
        <img
          src={logo}
          alt="Imagem direita"
          className="w-full h-full object-contain"
        />
      </div>

      <div className="container mx-auto text-white px-4">
        <div className="flex flex-col md:flex-row justify-center gap-25 items-center text-center md:text-left">
          <div className="max-w-[540px]">
            <h2
              style={{ lineHeight: "initial" }}
              className="text-3xl md:text-4xl font-extrabold font-mono mb-6"
            >
              Aprenda Programação de Forma Engajadora, Personalizada e Eficiente
            </h2>
            <div className="flex justify-center md:justify-start space-x-4">
              <Button
                btn="btn"
                btnType="btn-white"
                font="font-mono"
                text="text-large"
              >
                Comece agora
              </Button>
              <Button
                btn="btn"
                btnType="btn-gray-light"
                font="font-mono"
                text="text-large"
              >
                Contato
              </Button>
            </div>
          </div>

          <div className="flex justify-center md:justify-start space-x-8">
            <div className="text-left">
              <p className="font-mono text-heading-4 md:text-heading-2 font-bold">
                50+
              </p>
              <p className="text-normal font-inter font-semibold text-[#DEDEDE]">
                Trilhas de Aprendizado
              </p>
            </div>
            <div className="text-left">
              <p className="font-mono text-heading-4 md:text-heading-2 font-bold">
                100+
              </p>
              <p className="text-normal font-inter font-semibold text-[#DEDEDE]">
                Tutores Especializados
              </p>
            </div>
            <div className="text-left">
              <p className="font-mono text-heading-4 md:text-heading-2 font-bold">
                5000+
              </p>
              <p className="text-normal font-inter font-semibold text-[#DEDEDE]">
                Avaliações Positivas
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
