import { useState, useRef, useEffect } from "react";
import { ChevronDown, X } from "lucide-react";

interface SelectFieldProps {
  label: string;
  name: string;
  options: string[];
  placeholder?: string;
  onChange: (value: string[]) => void;
  value: string[];
}

export function SelectField({
  label,
  name,
  options,
  placeholder = "Selecione...",
  onChange,
  value,
}: SelectFieldProps) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function toggleOption(option: string) {
    if (value.includes(option)) {
      onChange(value.filter((item) => item !== option));
    } else {
      if (value.length < 2) {
        onChange([...value, option]);
      }
    }
  }

  function removeOption(option: string) {
    onChange(value.filter((item) => item !== option));
  }

  return (
    <div className="flex flex-col w-full relative mb-4" ref={ref}>
      {label && (
        <label htmlFor={name} className="block mb-1 font-mono font-bold">
          {label}
        </label>
      )}

      <div
        className="relative bg-white border border-gray-300 rounded-lg h-20 p-4 flex items-center justify-between cursor-pointer focus-within:ring-2 focus-within:ring-blue-500"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex flex-wrap gap-2 text-gray-700 font-inter">
          {value.length > 0 ? (
            value.map((v) => (
              <span
                key={v}
                className="flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-lg text-sm"
                onClick={(e) => e.stopPropagation()}
              >
                {v}
                <button
                  type="button"
                  className="text-gray-500 hover:text-gray-700"
                  onClick={() => removeOption(v)}
                >
                  <X className="w-4 h-4" />
                </button>
              </span>
            ))
          ) : (
            <span className="text-gray-400">{placeholder}</span>
          )}
        </div>
        <ChevronDown
          className={`w-5 h-5 text-gray-600 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-300 rounded-lg shadow max-h-60 overflow-y-auto z-10">
          {options.map((option) => (
            <div
              key={option}
              className={`px-4 py-3 cursor-pointer hover:bg-gray-100 ${
                value.includes(option) ? "bg-gray-200 font-semibold" : ""
              }`}
              onClick={() => toggleOption(option)}
            >
              {option}
            </div>
          ))}
        </div>
      )}

      <input type="hidden" name={name} value={value.join(",")} />
    </div>
  );
}
