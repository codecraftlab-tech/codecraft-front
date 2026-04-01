import { FiSearch } from "react-icons/fi";
import messageIcon from "@/assets/icons/Mensagens-Icon.png";
import notificationIcon from "@/assets/icons/notification-icon.png";

interface SearchBarTutorProps {
  placeholder?: string;
}

export function SearchBarTutor({ placeholder = "Buscar..." }: SearchBarTutorProps) {
  return (
    <div className="flex items-center gap-4 w-full">
      <div className="relative flex-1 max-w-xl">
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-black">
          <FiSearch className="h-5 w-5 text-black" />
        </div>

        <input
          type="text"
          placeholder={placeholder}
          className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 bg-[#F2F2F2] text-black focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div className="flex items-center gap-2">
        <button
          className="p-2 rounded-full cursor-pointer transition-transform transform hover:scale-125"
          aria-label="Messages"
        >
          <img src={messageIcon} alt="ícone de mensagem" className="w-6 h-6" />
        </button>
        <button
          className="p-2 rounded-full cursor-pointer transition-transform transform hover:scale-125"
          aria-label="Notifications"
        >
          <img src={notificationIcon} alt="ícone de notificação" className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}
