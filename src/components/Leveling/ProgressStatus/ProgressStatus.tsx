import vidasIcon from "@/assets/images/heart.png";
import checkIcon from "@/assets/images/check.png";
import { ProgressStatusProps } from "@/interfaces/ProgressStatusProps";

export function ProgressStatus({ correctCount, totalCorrects, lives }: ProgressStatusProps) {
  const progress = (correctCount / totalCorrects) * 100;

  return (
    <div className="flex flex-col items-center mt-12 gap-5 bg-white">
      <div className="flex items-center gap-[50px]">
        <div className="flex items-center gap-5">
          <img src={checkIcon} alt="Check" className="h-24 w-auto flex-shrink-0" />
          <span className="text-[#F27B13] font-jetbrains text-[28.5px] font-bold">{correctCount}</span>
        </div>
        <div className="relative w-[968px] h-10 rounded-[35px] bg-[#d9d9d9] overflow-hidden flex-shrink-0">
          <div className="h-full rounded-[34.5px] transition-[width] duration-300 ease-linear" style={{ width: `${progress}%`, background: "linear-gradient(184deg, #41d4d4 0%, #1f64bf 100%)" }} />
        </div>
        <div className="flex items-center gap-5">
          <img src={vidasIcon} alt="Coração" className="h-24 w-auto flex-shrink-0" />
          <span className="text-[#F27B13] font-jetbrains text-[28.5px] font-bold">x{lives}</span>
        </div>
      </div>
    </div>
  );
}
