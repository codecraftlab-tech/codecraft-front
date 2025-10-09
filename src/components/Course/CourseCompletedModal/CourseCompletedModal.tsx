import { useNavigate } from "react-router-dom";
import cabecaCamaleao from "@/assets/images/cabeca-camaleao.png";
import { CourseCompletedModalProps } from "@/interfaces/CourseCompletedModalProps";

export function CourseCompletedModal({ isOpen, onClose, courseId, courseName }: CourseCompletedModalProps) {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleGoToCourse = () => {
    onClose();
    navigate(`/course/${courseId}`);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="absolute inset-0 bg-black/60" onClick={onClose}></div>
      <div className="bg-white relative mt-16 flex flex-col justify-center p-6 rounded-lg gap-8">
        <div className="flex gap-10">
          <img className="mt-10 w-26 h-26 object-contain" src={cabecaCamaleao} alt="cabeça camaleão" />
          <div className="flex flex-col gap-8 p-2">
            <div className="relative bg-[#D9D9D9] rounded-[15px] py-8 px-12 text-center flex flex-col items-center justify-center">
              <p className="text-2xl text-black font-mono font-bold mb-2">Você já concluiu o curso "{courseName}"!</p>
              <p className="text-2xl text-[#1F64BF] font-mono font-extrabold">Deseja refazê-lo?</p>
              <div className="absolute left-[-12px] bottom-1 -translate-y-1/2 w-0 h-0 border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent border-r-[12px] border-r-[#D9D9D9]"></div>
            </div>
            <div className="flex justify-center items-center gap-4">
              <button onClick={handleGoToCourse} className="px-8 py-2 rounded-full text-white font-mono text-xl font-extrabold bg-gradient-to-r from-[#F8B174] to-[#F27B13] hover:opacity-80 cursor-pointer transition">
                Ir para o Curso
              </button>
              <button onClick={onClose} className="px-6 py-2 rounded-full text-black font-mono text-xl font-extrabold bg-gray-200 hover:bg-gray-300 transition cursor-pointer">
                Cancelar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
