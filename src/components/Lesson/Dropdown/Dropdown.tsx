import { DropdownProps } from "@/interfaces/DropdownProps";

export function Dropdown<T>({ label, items, currentIndex, isOpen, onToggle, onSelect, getItemLabel, icon: Icon, bgColor, dropdownColor, textColor, hoverColor, titleColor }: DropdownProps<T>) {
  return (
    <div className="relative font-bold py-4 px-8 max-w-[250px] cursor-pointer select-none" style={{ backgroundColor: bgColor }} onClick={onToggle}>
      <h2 className="text-xl font-mono flex items-center justify-center w-full" style={{ color: titleColor }}>
        <span className="flex items-center">
          <Icon size={20} className="mr-4" /> {label}
        </span>
        <span className="text-sm ml-2" style={{ color: titleColor }}>
          ({items.length > 0 ? currentIndex + 1 : 0}/{items.length})
        </span>
      </h2>

      {isOpen && (
        <div className="absolute top-full left-0 w-full text-center font-inter text-lg shadow z-10 py-2" style={{ backgroundColor: dropdownColor }}>
          {items.map((item, index) => (
            <div key={index} onClick={() => onSelect(index)} className="p-2 cursor-pointer" style={{ color: textColor, transition: "color 0.2s" }} onMouseEnter={(e) => (e.currentTarget.style.color = hoverColor)} onMouseLeave={(e) => (e.currentTarget.style.color = textColor)}>
              {getItemLabel(item)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
