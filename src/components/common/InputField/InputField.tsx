import { FaEye, FaEyeSlash } from "react-icons/fa";
import { InputProps } from "@/interfaces/InputProps";

export function InputField({
  label,
  type,
  name,
  value,
  placeholder,
  showPassword,
  showToggle,
  onTogglePassword,
  onChange,
}: InputProps) {
  return (
    <>
      <div className="mb-4 relative">
        <label htmlFor={name} className="block mb-1 font-mono font-bold">
          {label}
        </label>
        <input
          type={
            showToggle && showPassword !== undefined
              ? showPassword
                ? "text"
                : "password"
              : type
          }
          placeholder={placeholder}
          value={value}
          name={name}
          id={name}
          onChange={onChange}
          required
          className="w-full p-4 font-inter border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-400 placeholder-gray-300 mb-2"
        />
        {showToggle && onTogglePassword && (
          <button
            type="button"
            onClick={onTogglePassword}
            className="absolute right-4 top-12 text-gray-400 cursor-pointer text-xl"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        )}
      </div>
    </>
  );
}
