import { Card } from "@/components/Landing/WhoIsItForCard/Card";
import Profissional from "../../../assets/icons/Profissional_ICON.svg";
import Estudante from "../../../assets/icons/Estudante_ICON.svg";
import Empresa from "../../../assets/icons/Empresa_ICON.svg";

export function WhoIsItFor() {
  return (
    <>
      {/* Altura reduzida: 743 - 58.5 = 684.5 */}
      <div
        data-testid="app-whoisitfor"
        className="w-[1920px] h-[684.5px] mx-auto flex flex-col justify-center items-center gap-12 "
        style={{ backgroundColor: "rgba(248, 248, 248, 0.56)" }}
      >
        <p className="block text-center text-[48px] font-semibold text-black --font-mono">
          Para quem é o CodeCraft?
        </p>

        <div className="flex flex-col md:flex-row justify-start w-full pl-[320px] gap-[31px]">
          <Card withShadow>
            <div className="flex flex-col items-center justify-center h-full gap-4">
              <img
                src={Estudante}
                alt="Ícone 1"
                className="w-[64px] h-[88px]"
              />
              <span className="block text-[#353535] text-lg text-center --font-inter">
                Estudantes iniciantes que querem aprender programação de froma pratica
              </span>
            </div>
          </Card>

          <Card>
            <div className="flex flex-col items-center justify-center h-full gap-4">
              <img
                src={Profissional}
                alt="Ícone 2"
                className="w-[80px] h-[92px]"
              />
              <span className="block text-[#353535] text-lg text-center --font-inter">
                Profissionais que buscam atualização ou especialização
              </span>
            </div>
          </Card>

          <Card withShadow>
            <div className="flex flex-col items-center justify-center h-full gap-4">
              <img src={Empresa} alt="Ícone 3" className="w-[94px] h-[92px]" />
              <span className="block text-gray-700 text-lg text-center --font-inter">
                Empresas que desejam treinar suas equipes com trilhas
                personalizadas
              </span>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
