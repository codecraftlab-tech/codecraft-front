import ESTRELA from "@/assets/icons/ESTRELA.png";

type TutorCardProps = {
  foto: string;
  nome: string;
  cargo: string;
  avaliacao: number;
  estudantes: number;
  gapClass?: string; 
};

export function TutorCard({
  foto,
  nome,
  cargo,
  avaliacao,
  estudantes,
  gapClass = "gap-3", 
}: TutorCardProps) {
  return (
    <div
      className={`w-[244px] min-h-[350px] rounded-[18px] border border-[#E9EAF0] shadow-2xl bg-white p-4 flex flex-col items-center ${gapClass} pb-3`}
    >
      <img
        src={foto}
        alt={`Foto de ${nome}`}
        className="w-full h-[160px] object-cover rounded-[12px]"
      />

      <div className="flex flex-col items-center">
        <p className="font-jetbrains-mono text-xl font-bold">{nome}</p>
        <p className="text-gray-500 text-base">{cargo}</p>
      </div>

      <div className="w-full border-t border-gray-300 my-2" />

      <div className="flex justify-between items-center w-full px-2">
        <div className="flex items-center gap-1">
          <img src={ESTRELA} alt="Estrela" className="w-5 h-5" />
          <span className="text-black font-medium">{avaliacao.toFixed(1)}</span>
        </div>
        <div className="text-gray-600 text-sm">
          <span className="font-medium">{estudantes}</span> estudantes
        </div>
      </div>
    </div>
  );
}
