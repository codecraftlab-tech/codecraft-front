import { useState } from "react";
import UserIcon from "@/assets/icons/UserIcon.png";
import { Image, Paperclip } from "lucide-react";
import { Button } from "@/components/common/Button";

interface Message {
  id: number;
  sender: string;
  text: string;
  time: string;
  isMe: boolean;
  image?: string;
  date?: string;
}

const mockConversations: Record<number, Message[]> = {
  1: [
    { id: 1, sender: "Francisco Lima", text: "Bom dia, professor", time: "09:00", isMe: false, date: "15/06/2025" },
    { id: 2, sender: "Marcus Tavares", text: "Olá, Francisco. Tudo bom? Em que posso lhe ajudar?", time: "09:16", isMe: true, date: "15/06/2025" },
    { id: 3, sender: "Francisco Lima", text: "Professor, estou com dificuldade para entender como o for funciona no Python. Poderia me explicar com um exemplo simples?", time: "09:16", isMe: false, date: "15/06/2025" },
  ],
};

export function ChatConversation({ chatId }: { chatId: number }) {
  const [messages, setMessages] = useState<Message[]>(mockConversations[chatId] || []);
  const [input, setInput] = useState("");

  function sendMessage() {
    setMessages((prev) => [...prev, { id: prev.length + 1, sender: "Marcus Tavares", text: input, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), isMe: true }]);
    setInput("");
    console.log("Enviar mensagem:", input);
  }

  return (
    <div className="flex flex-col">
      <div className="text-center font-inter text-sm text-gray-500 py-2  mb-4">{messages[0]?.date}</div>

      <div className="overflow-y-auto px-6 space-y-4 mb-4">
        {messages.map((msg) => (
          <div key={msg.id} className="flex gap-2">
            {!msg.isMe ? <img src={msg.image || UserIcon} alt={msg.sender || "Avatar"} className="w-8 h-8 rounded-full mt-1" /> : <img src={UserIcon} alt="Avatar" className="w-8 h-8 rounded-full mt-1" />}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="font-bold font-mono text-md">{msg.sender}</span>
                <span className="text-xs text-gray-500">{msg.time}</span>
              </div>
              <p className="text-xs font-inter">{msg.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="py-4 px-6 flex flex-col items-center bg-white">
        <textarea placeholder="Escreva uma mensagem" value={input} onChange={(e) => setInput(e.target.value)} rows={4} className="w-full p-4 rounded-lg bg-gray-200 outline-none font-inter text-sm resize-none" />

        <div className="flex justify-between items-center w-full mt-4">
          <div className="flex items-center gap-4 px-2">
            <button className="text-gray-400 hover:text-gray-800 cursor-pointer">
              <Image size={24} />
            </button>
            <button className="text-gray-400 hover:text-gray-800 cursor-pointer">
              <Paperclip size={24} />
            </button>
          </div>

          <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-xs" style={{ padding: "8px 20px" }} type="button" onClick={sendMessage}>
            Enviar
          </Button>
        </div>
      </div>
    </div>
  );
}
