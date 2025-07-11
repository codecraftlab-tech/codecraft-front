import { SunIcon, MoonIcon } from "@heroicons/react/24/solid";
import { useState } from "react";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  function toggleTheme() {
    setIsDark(!isDark);
  }

  return (
    <button onClick={toggleTheme} className={`w-14 h-8 rounded-full flex items-center px-1 transition-colors duration-300 cursor-pointer ${isDark ? "bg-[#1f64bf] justify-end" : "bg-[#8fccff] justify-start"}`}>
      {isDark ? <MoonIcon className="w-5 h-5 text-yellow-300" /> : <SunIcon className="w-5 h-5 text-yellow-200" />}
    </button>
  );
}
