import { useContext, useState } from "react";
import { Search } from "lucide-react";
import { AuthContext } from "@/contexts/AuthContext";
import { ChatConversation } from "../ChatConversation";
import UserIcon from "@/assets/icons/UserIcon.png";

interface MessagePreview {
  id: number;
  name: string;
  date: string;
  time: string;
  text: string;
  unreadCount: number;
  image?: string;
}

const mockMessages: MessagePreview[] = [
  {
    id: 1,
    name: "Francisco Lima",
    date: "15/06/2025",
    time: "09:16",
    text: "Professor, estou com dificuldade para entender...",
    unreadCount: 1,
  },
  {
    id: 2,
    name: "Matheus Omar",
    date: "15/06/2025",
    time: "15:30",
    text: "Notei que ainda tenho dificuldade com funções...",
    unreadCount: 2,
  },
  {
    id: 3,
    name: "João Felipe",
    date: "12/06/2025",
    time: "16:00",
    text: "Gostaria de receber um feedback sobre o meu...",
    unreadCount: 1,
  },
];

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedChat, setSelectedChat] = useState<number | null>(null);

  const { loggedInUser } = useContext(AuthContext);
  const user = loggedInUser?.user ?? null;

  const filteredMessages = mockMessages.filter((msg) => msg.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="fixed bottom-0 right-10 w-[490px] z-50">
      <div className="bg-[#F27B13] text-white px-4 py-2 rounded-t-lg flex justify-between items-center cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
        <div className="flex items-center gap-3">
          {selectedChat ? (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedChat(null);
                }}
                className="cursor-pointer flex rotate-90"
              >
                <span>▼</span>
              </button>
              <img src={mockMessages.find((msg) => msg.id === selectedChat)?.image || UserIcon} alt={mockMessages.find((msg) => msg.id === selectedChat)?.name || "Avatar"} className="w-8 h-8 rounded-full object-cover" />
              <span className="font-bold font-mono text-xl">{mockMessages.find((msg) => msg.id === selectedChat)?.name}</span>
            </>
          ) : (
            <>
              <img src={user?.image || UserIcon} alt={user?.name || "Avatar"} className="w-8 h-8 rounded-full object-cover" />
              <span className="font-bold font-mono text-xl">Mensagens</span>
            </>
          )}
        </div>
        <span className="transform transition-transform">{isOpen ? "▼" : "▲"}</span>
      </div>

      {isOpen && (
        <div className="bg-white rounded-b-lg flex flex-col justify-end h-[520px]">
          {selectedChat ? (
            <ChatConversation chatId={selectedChat} />
          ) : (
            <>
              <div className="p-4 border-b border-gray-300">
                <div className="flex font-inter items-center bg-gray-100 rounded-full px-4 py-1">
                  <input type="text" placeholder="Pesquisar mensagens" className="ml-2 bg-transparent outline-none flex-1 text-md" value={search} onChange={(e) => setSearch(e.target.value)} />
                  <Search size={18} className="text-gray-500" />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto">
                {filteredMessages.length > 0 ? (
                  filteredMessages.map((msg) => (
                    <div key={msg.id} className="flex items-center gap-3 px-6 py-4 border-b border-gray-300 hover:bg-gray-50 cursor-pointer" onClick={() => setSelectedChat(msg.id)}>
                      <img src={msg.image || UserIcon} alt={msg.name || "Avatar"} className="w-12 h-12 rounded-full object-cover" />
                      <div className="flex-1">
                        <div className="flex gap-4 font-mono text-md">
                          <span className="font-semibold">{msg.name}</span>
                          <div className="text-[#797979] text-xs font-inter flex items-center gap-2">
                            <span>{msg.date},</span>
                            <span>{msg.time}</span>
                          </div>
                        </div>
                        <p className="text-gray-600 font-inter text-xs line-clamp-1">{msg.text}</p>
                      </div>
                      {msg.unreadCount > 0 && <span className="bg-[#1F64BF] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">{msg.unreadCount}</span>}
                    </div>
                  ))
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-400 text-sm">Nenhuma mensagem encontrada!</div>
                )}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
