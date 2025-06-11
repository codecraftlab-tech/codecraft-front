import goldenChest from "@/assets/icons/bau-de-ouro.png";
import path from "@/assets/icons/caminho.png";
import goldenStatue from "@/assets/icons/estatua-de-ouro.png";
import caudaCamaleao from "@/assets/icons/cauda-camaleao.png";
import livrosCamaleaoInvertido from "@/assets/icons/livros-camaleao-invertido.png";
import bauCamaleao from "@/assets/icons/bau-camaleao.png";
import camaleaoRei from "@/assets/icons/camaleao-rei.png";
import statue from "@/assets/icons/estatua.png";
import camaleaoAzul from "@/assets/icons/camaleao-azul.png";
import planta from "@/assets/icons/planta.png";
import bauNormal from "@/assets/icons/bau-normal.png";

type Section = {
  title: string;
  items: string[];
};

const section: Section[] = [
  {
    title: "Descoberta",
    items: [planta, caudaCamaleao, bauNormal],
  },
  {
    title: "Maestria",
    items: [path, livrosCamaleaoInvertido, statue, camaleaoAzul],
  },
  {
    title: "Prestígio",
    items: [goldenStatue, goldenChest, camaleaoRei, bauCamaleao],
  },
];

export function Achievement() {
  return (
    <div className="flex flex-col gap-5 rounded-xl text-white">
      {section.map((section) => (
        <div key={section.title} className="border border-blue-500 rounded-xl py-4 px-10 bg-[#30333E] shadow-lg">
          <h2 className="text-heading-6 font-mono font-bold mb-4 pt-4">{section.title}</h2>
          <div className="flex flex-wrap items-center gap-10">
            {section.items.map((icon, idx) => (
              <div key={idx}>
                <img src={icon} alt="ícone" className="w-32 h-32" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
