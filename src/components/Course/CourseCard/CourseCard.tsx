import { Course } from "@/interfaces/Course";
import { Link } from "react-router-dom";
import CubeIcon from "@/assets/icons/Cuboapagado.png";
import StarIcon from "@/assets/icons/ESTRELA.png";

export function CourseCard({ id, title, img }: Course) {
  return (
    <div className="flex flex-col items-start text-white">
      <div className="flex items-center gap-4">
        <img src={StarIcon} alt="Ícone" className="w-10 h-10" />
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
        <Link to={`/leveling/${id}`} className="block transition-transform hover:scale-105">
          <img src={img || CubeIcon} alt={title} className="w-50 h-50" />
        </Link>
      </div>
    </div>
  );
}
