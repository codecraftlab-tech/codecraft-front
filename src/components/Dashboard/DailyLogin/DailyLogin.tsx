import codeCoin from "@/assets/icons/code-coin.png";
import bauCamaleao from "@/assets/icons/bau-camaleao.png";

export function DailyLogin() {
  return (
    <div className="bg-white rounded-md p-2 flex items-center justify-around max-w-md w-full">
      <div>
        <h2 className="text-xl font-mono font-extrabold mb-2 pl-2">Login diário</h2>
        <div className="flex space-x-2">
          {Array(4)
            .fill(0)
            .map((_, index) => (
              <img
                key={index}
                src={codeCoin}
                alt={`Moeda do CodeCraft`}
                className="w-15"
              />
            ))}
        </div>
      </div>
      <img src={bauCamaleao} alt="Baú com camaleão" className="w-30" />
    </div>
  );
}
