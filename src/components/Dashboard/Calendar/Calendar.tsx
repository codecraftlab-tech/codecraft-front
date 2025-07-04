export function Calendar() {
  const events = [
    { time: "09:00", title: "Evento 1" },
    { time: "11:30", title: "Evento 2" },
    { time: "14:00", title: "Evento 3" },
    { time: "16:00", title: "Evento 4" },
    { time: "17:30", title: "Evento 5" },
    { time: "19:00", title: "Evento 6" },
  ];

  return (
    <div className="bg-white rounded-xl shadow-md p-4 w-full h-80 flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-black text-xl font-mono font-bold">Calendário</h2>
          <p className="text-sm font-inter text-[#6E7485]">{events.length} eventos hoje</p>
        </div>
        <div className="bg-[#F0F0F0] font-inter text-sm px-8 py-1 rounded-[25px] text-gray-800">
          hoje
        </div>
      </div>

      {/* Scrollable Event List */}
      <div className="flex flex-col gap-3 overflow-y-auto pr-1" style={{ maxHeight: "100%" }}>
        {events.map((event, index) => (
          <div key={index} className="flex items-center gap-3 h-17 flex-shrink-0">
            <span className="text-sm font-medium text-gray-700 w-12">
              {event.time}
            </span>
            <div className="bg-[#D9D9D9] rounded-md flex-1 h-full flex items-center px-3 text-sm text-gray-700">
              {event.title}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
