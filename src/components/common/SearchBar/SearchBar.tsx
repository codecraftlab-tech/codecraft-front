import { FiSearch } from "react-icons/fi";
import messageIcon from "@/assets/icons/Mensagens-Icon.svg";
import notificationIcon from "@/assets/icons/Notificacoes-Icon.svg";

interface SearchBarProps {
  placeholder?: string;
}

export function SearchBar({ placeholder = "" }: SearchBarProps) {
  return (
    <div className="flex items-center gap-4 w-full">
      <div className="relative flex-1 max-w-xl">
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
          <FiSearch className="h-5 w-5" />
        </div>

        <input
          type="text"
          placeholder={placeholder}
          className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div className="flex items-center gap-1">
        <button
          className="p-2 text-gray-100 hover:scale-125 rounded-full cursor-pointer"
          aria-label="Messages"
        >
          <img src={messageIcon} alt=" ícone de mensagem" />
        </button>
        <button
          className="p-2 text-gray-100 hover:scale-125 rounded-full cursor-pointer"
          aria-label="Notifications"
        >
          <img src={notificationIcon} alt="ícone de notificação" />
        </button>
      </div>
    </div>
  );
}
