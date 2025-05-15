import { WhoIsItForCard } from "@/components/Landing/WhoIsItForCard";
import Profissional from "../../../assets/icons/Profissional_ICON.svg";
import Estudante from "../../../assets/icons/Estudante_ICON.svg";
import Empresa from "../../../assets/icons/Empresa_ICON.svg";

const cardData = [
  {
    withShadow: true,
    image: Estudante,
    width: "w-[80px]",
    height: "h-[80px]",
    text: "Estudantes iniciantes que querem aprender programação de forma prática",
  },
  {
    withShadow: false,
    image: Profissional,
    width: "w-[80px]",
    height: "h-[80px]",
    text: "Profissionais que buscam atualização ou especialização",
  },
  {
    withShadow: true,
    image: Empresa,
    width: "w-[80px]",
    height: "h-[80px]",
    text: "Empresas que desejam treinar suas equipes com trilhas personalizadas",
  },
];

export function WhoIsItFor() {
  return (
    <>
      <div
        data-testid="app-whoisitfor"
        className="w-full h-[684.5px] mx-auto flex flex-col justify-center items-center gap-12"
        style={{ backgroundColor: "rgba(248, 248, 248, 0.56)" }}
      >
        <h2 className="block text-center text-[48px] font-extrabold text-black font-mono">
          Para quem é o CodeCraft?
        </h2>

        <div className="flex flex-col md:flex-row justify-center w-full gap-[31px]">
          {cardData.map((card, index) => (
            <WhoIsItForCard
              key={index}
              withShadow={card.withShadow}
              image={card.image}
              width={card.width}
              height={card.height}
            >
              {card.text}
            </WhoIsItForCard>
          ))}
        </div>
      </div>
    </>
  );
}
