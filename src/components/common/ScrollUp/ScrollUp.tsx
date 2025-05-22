import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function ScrollUp() {
  const [isVisible, setIsVisible] = useState(false);

  function toggleVisibility() {
    if (window.scrollY > 200) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  }

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-6 right-6 z-50 p-3 rounded-full text-white shadow-md transition-all duration-300 transform cursor-pointer ${
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
      } hover:scale-110`}
      aria-label="Voltar ao topo"
      style={{
        backgroundImage: "linear-gradient(90deg, #1f64bf, #39bfa7)",
      }}
    >
      <ArrowUp size={20} />
    </button>
  );
}
