interface UserStatsBarProps {
  estudantes: number;
  tutores: number;
  adms: number;
  className?: string; // nova prop opcional
}

export function UserStatsBar({ estudantes, tutores, adms, className }: UserStatsBarProps) {
  const total = estudantes + tutores + adms;

  const percEstudantes = (estudantes / total) * 100;
  const percTutores = (tutores / total) * 100;
  const percAdms = (adms / total) * 100;

  return (
    <div className={`w-full bg-white rounded-md p-3 flex flex-col gap-2 ${className}`}>
      {/* Legenda com cores */}
      <div className="flex justify-start items-center gap-4 text-sm font-inter font-medium text-black">
        <span className="flex items-center gap-1">
          <div className="w-3 h-3 bg-[#1F64BF] rounded-full" />
          Estudantes: {estudantes}
        </span>
        <span className="flex items-center gap-1">
          <div className="w-3 h-3 bg-[#39BFA7] rounded-full" />
          Tutores: {tutores}
        </span>
        <span className="flex items-center gap-1">
          <div className="w-3 h-3 bg-[#F27B13] rounded-full" />
          ADMs: {adms}
        </span>
      </div>

      {/* Barra de proporção */}
      <div className="w-full h-6 bg-gray-200 rounded-[5px] overflow-hidden flex mt-2">
        <div style={{ width: `${percEstudantes}%` }} className="bg-[#1F64BF] h-full" />
        <div style={{ width: `${percTutores}%` }} className="bg-[#39BFA7] h-full" />
        <div style={{ width: `${percAdms}%` }} className="bg-[#F27B13] h-full" />
      </div>
    </div>
  );
}
