import { DropdownProps } from "@/interfaces/DropdownProps";
import { sortItemsByOrder } from "@/utils/sortedItems";
import { useEffect, useRef } from "react";

export function Dropdown<T>({ label, items, currentIndex, isOpen, onToggle, onSelect, getItemLabel, icon: Icon, bgColor, dropdownColor, textColor, hoverColor, titleColor, onClose, withDividers = false, maxHeight = "500px" }: DropdownProps<T>) {
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        if (isOpen) onClose();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  const sortedItems = sortItemsByOrder(items as any[]);

  return (
    <div ref={dropdownRef} className="relative font-bold py-4 px-12 max-w-[250px] cursor-pointer select-none" style={{ backgroundColor: bgColor }} onClick={onToggle}>
      <h2 className="text-xl font-mono flex items-center justify-center w-full" style={{ color: titleColor }}>
        <span className="flex items-center">
          <Icon size={20} className="mr-4" /> {label}
        </span>
        <span className="text-sm ml-2" style={{ color: titleColor }}>
          ({items.length > 0 ? currentIndex + 1 : 0}/{items.length})
        </span>
      </h2>

      {isOpen && (
        <div
          className="absolute top-full left-0 w-full text-center font-inter text-lg shadow z-10 py-2"
          style={{
            backgroundColor: dropdownColor,
            maxHeight: maxHeight,
            overflowY: "auto",
          }}
        >
          {sortedItems.map((item, index) => {
            const isSelected = index === currentIndex;
            return (
              <div
                key={index}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(index);
                  onClose();
                }}
                className={`p-2 cursor-pointer ${withDividers && index !== items.length - 1 ? "border-b border-gray-500 mx-4" : ""}`}
                style={{
                  color: isSelected ? hoverColor : textColor,
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = hoverColor)}
                onMouseLeave={(e) => (e.currentTarget.style.color = isSelected ? hoverColor : textColor)}
              >
                {getItemLabel(item)}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
