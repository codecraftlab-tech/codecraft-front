import codeCoin from "@/assets/icons/code-coin.png";
import bauCamaleao from "@/assets/icons/bau-camaleao.png";
import { useAccessStreak } from "@/hooks/useAccessStreak";
import { Loading } from "@/components/common/Loading";

export function DailyLogin() {
  const { streakCount, loading, error } = useAccessStreak();

  if (loading) return <Loading color="#39BFA7" />;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="bg-white rounded-md p-2 flex items-center justify-around max-w-md w-full">
      <div>
        <h2 className="text-xl font-mono font-extrabold mb-2 pl-2">Login diário</h2>
        <div className="flex space-x-2">
          {Array(4)
            .fill(0)
            .map((_, index) => {
              const isCoinEnabled = index < streakCount;
              return <img key={index} src={codeCoin} alt={`Moeda do CodeCraft ${isCoinEnabled ? "coletada" : "pendente"}`} className={`w-15 transition-all duration-300 ${!isCoinEnabled ? "opacity-40 grayscale" : ""}`} />;
            })}
        </div>
      </div>
      <img src={bauCamaleao} alt="Baú com camaleão" className="w-30" />
    </div>
  );
}
