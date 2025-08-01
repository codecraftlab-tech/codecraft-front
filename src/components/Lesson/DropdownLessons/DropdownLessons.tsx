import { DropdownLessonsProps } from "@/interfaces/DropdownLessonsProps";
import { Monitor } from "lucide-react";

export function DropdownLessons({ lessons, currentIndex, isOpen, onToggle, onSelect }: DropdownLessonsProps) {
  return (
    <div className="relative bg-[#F27B13] font-bold py-4 max-w-[250px] cursor-pointer select-none" onClick={onToggle}>
      <h2 className="text-2xl font-mono flex items-center justify-center w-full">
        <span className="flex items-center">
          <Monitor size={20} className="mr-4" /> Lições
        </span>
        <span className="text-sm ml-4">
          ({lessons.length > 0 ? currentIndex + 1 : 0}/{lessons.length})
        </span>
      </h2>

      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-[#F7963D] text-black text-center font-mono shadow z-10 py-2">
          {lessons.map((lesson, index) => (
            <div key={lesson.id} onClick={() => onSelect(index)} className="p-2 hover:text-white cursor-pointer">
              {lesson.title}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
