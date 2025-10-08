import { Course } from "@/interfaces/Course";
import { useState } from "react";
import { CourseStartModal } from "../CourseStartModal";
import { CourseCompletedModal } from "../CourseCompletedModal";

interface CourseCardProps extends Course {
  img: string;
  status: "NOT_STARTED" | "IN_PROGRESS" | "COMPLETED";
}

export function CourseCard({ id, title, img, logoUrl, status }: CourseCardProps) {
  const [isStartModalOpen, setIsStartModalOpen] = useState(false);
  const [isCompletedModalOpen, setIsCompletedModalOpen] = useState(false);

  const handleCardClick = () => {
    if (status === "COMPLETED") {
      setIsCompletedModalOpen(true);
    } else {
      setIsStartModalOpen(true);
    }
  };

  return (
    <div className="flex flex-col items-start text-white">
      <div className="flex items-center gap-4">
        <img src={logoUrl} alt="Ícone" className="w-10 h-10" />
        <div
          className="rounded-[15px] p-[3px] w-[250px]"
          style={{
            background: "linear-gradient(90deg, #F27B13, #39BFA7, #1F64BF)",
          }}
        >
          <div className="rounded-[12px] px-4 py-2" style={{ backgroundColor: "rgba(64, 64, 64, 0.9)" }}>
            <p className="text-white text-2xl font-mono font-bold line-clamp-1">{title}</p>
          </div>
        </div>
      </div>

      <div className="mt-4 w-full flex justify-center">
        <button onClick={handleCardClick} className="block transition-transform hover:scale-105 cursor-pointer">
          <img src={img} alt={title} className="w-50 h-50" />
        </button>
      </div>

      <CourseStartModal isOpen={isStartModalOpen} onClose={() => setIsStartModalOpen(false)} courseId={id} />
      <CourseCompletedModal isOpen={isCompletedModalOpen} onClose={() => setIsCompletedModalOpen(false)} courseId={id} courseName={title} />
    </div>
  );
}
