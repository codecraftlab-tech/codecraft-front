import codeCoin from "@/assets/icons/code-coin.png";
import caudaCamaleao from "@/assets/icons/cauda-camaleao.png";
import livrosCamaleao from "@/assets/icons/livros-camaleao.png";
import bronzeChest from "@/assets/icons/bau-de-bronze.png";
import silverChest from "@/assets/icons/bau-de-prata.png";
import goldenChest from "@/assets/icons/bau-de-ouro.png";
import path from "@/assets/icons/caminho.png";
import goldenStatue from "@/assets/icons/estatua-de-ouro.png";

type Mission = {
  icon: string;
  current: number;
  total: number;
  description: string;
  reward: string;
};

const missions: Mission[] = [
  {
    icon: caudaCamaleao,
    current: 30,
    total: 30,
    description: "Ganhe 30 XP",
    reward: bronzeChest,
  },
  {
    icon: livrosCamaleao,
    current: 3,
    total: 4,
    description: "Complete 4 lições",
    reward: silverChest,
  },
  {
    icon: codeCoin,
    current: 2,
    total: 3,
    description: "Verifique 3 materiais",
    reward: goldenChest,
  },
  {
    icon: path,
    current: 0,
    total: 1,
    description: "Finalize 1 trilha",
    reward: goldenStatue,
  },
];

export function DailyMissions() {
  return (
    <div className="bg-[#1A1D2E] text-white p-4 rounded-md w-3/4 border-2 mx-auto border-blue-500">
      {missions.map((mission, index) => {
        const progress = (mission.current / mission.total) * 100;
        return (
          <div
            key={index}
            className="mb-4 border-b border-gray-700 pb-4 last:border-none last:pb-0"
          >
            <div className="flex items-center justify-between">
              <img src={mission.icon} alt="Ícone missão" className="w-20" />
              <div className="flex-1 relative">
                <div className="w-full bg-gray-500 h-6 rounded-full overflow-hidden relative">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-bold font-mono">
                    {`${mission.current}/${mission.total}`}
                  </span>
                </div>
              </div>
              <img src={mission.reward} alt="Recompensa" className="w-20" />
            </div>
            <p className="text-center font-mono">{mission.description}</p>
          </div>
        );
      })}
    </div>
  );
}
