interface FutureEventProps {
  name: string;
  locationAndDate: string;
  description: string;
}

export function FutureEvent({ name, locationAndDate, description }: FutureEventProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 flex w-full h-34">
      {/* Quadrado lateral com largura e altura fixas */}
      <div className="bg-[#D9D9D9] w-26 h-24 self-center rounded-md flex-shrink-0"></div>

      {/* Conteúdo textual */}
      <div className="ml-4 flex flex-col justify-center">
        <h3 className="font-mono font-bold text-[20px] text-black">{name}</h3>
        <p className="text-[16px] text-[#6E7485] mt-1">{locationAndDate}</p>
        <p className="text-[12px] text-gray-700 mt-2">{description}</p>
      </div>
    </div>
  );
}
