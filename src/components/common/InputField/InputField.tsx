import { forwardRef } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { InputProps } from "@/interfaces/InputProps";

export const InputField = forwardRef<HTMLInputElement, InputProps>(function InputField({ label, type, name, value, placeholder, showPassword, showToggle, onTogglePassword, onChange, error, errorMessage, className, toggleIconTop = "top-12" }, ref) {
  return (
    <div className="mb-4 relative w-full">
      {label && (
        <label htmlFor={name} className="block mb-1 font-mono font-bold">
          {label}
        </label>
      )}
      <input ref={ref} type={showToggle && showPassword !== undefined ? (showPassword ? "text" : "password") : type} placeholder={placeholder} value={value} name={name} id={name} onChange={onChange} required className={`${className} w-full p-4 font-inter border rounded-lg focus:outline-none focus:ring-2 ${error ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-500"} focus:outline-none focus:ring-2 rounded-lg`} />
      {showToggle && onTogglePassword && (
        <button type="button" onClick={onTogglePassword} className={`absolute right-4 ${toggleIconTop} text-gray-400 cursor-pointer text-xl`} tabIndex={-1}>
          {showPassword ? <FaEyeSlash /> : <FaEye />}
        </button>
      )}
      {error && errorMessage && <span className="text-red-500 text-sm mt-1 block font-inter">{errorMessage}</span>}
    </div>
  );
});
