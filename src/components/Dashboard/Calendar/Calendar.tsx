export function Calendar() {
  const events = [
    { time: "1º lugar", title: "Marcus Tavares" },
    { time: "2º lugar", title: "Hiali Rocha" },
    { time: "3º lugar", title: "Matheus Omar" },
    { time: "4º lugar", title: "Zeca" },
    { time: "5º lugar", title: "João Felipe" },
  ];

  return (
    <div className="bg-white rounded-xl shadow-md p-4 w-full h-80 flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-black text-xl font-mono font-bold">Ranking</h2>
          <p className="text-sm font-inter text-[#6E7485]">Atualizado hoje</p>
        </div>
        <div className="bg-[#F0F0F0] font-inter text-sm px-8 py-1 rounded-[25px] text-gray-800">
          esta semana
        </div>
      </div>

      <div
        className="flex flex-col gap-3"
        style={{
          maxHeight: "100%",
          overflowY: "auto",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {events.map((event, index) => ( 
          <div key={index} className="flex items-center gap-3 h-17 flex-shrink-0">
            <span className="text-sm font-medium text-gray-700 w-15">
              {event.time}
            </span>
            <div className="bg-[#D9D9D9] rounded-md flex-1 h-full flex items-center px-3 text-sm text-gray-700">
              {event.title}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        div::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}