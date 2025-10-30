export function Calendar() {
  const users = [
    { name: "João Silva" },
    { name: "Maria Souza" },
    { name: "Carlos Pereira" },
    { name: "Ana Oliveira" },
    { name: "Lucas Santos" },
    { name: "Fernanda Costa" },
  ];

  return (
    <div className="bg-white rounded-xl shadow-md p-4 w-full h-80 flex flex-col">
      <div className="mb-4">
        <h2 className="text-black text-xl font-mono font-bold text-left">Ranking</h2>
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
        {users.map((user, index) => (
          <div key={index} className="flex items-center gap-3 h-17 flex-shrink-0">
            <span className="text-sm font-medium text-gray-700 w-12 text-left">
              {index + 1}º
            </span>
            <div className="bg-[#D9D9D9] rounded-md flex-1 h-full flex items-center px-3 text-sm text-gray-700">
              {user.name}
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
