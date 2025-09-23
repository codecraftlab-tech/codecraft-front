import { useCourse } from "@/hooks/useCourse";
import { useTrail } from "@/hooks/useTrail";
import { Loading } from "@/components/common/Loading";
import livrosCamaleao from "@/assets/icons/livros-camaleao-SVG.svg";
import { useNavigate } from "react-router-dom";
import { useEnrollment } from "@/hooks/useEnrollment";
import { Toaster } from "react-hot-toast";
import { YourTracksCardProps } from "@/interfaces/YourTracksCardProps";

export function YourTracksCard({ courseId, trailId, showButton = true, children }: YourTracksCardProps) {
  const navigate = useNavigate();
  const isCourse = !!courseId;
  const { enrollInCourse, loading: enrolling } = useEnrollment();
  const { course, loading: loadingCourse } = useCourse(courseId || "");
  const { trail, loading: loadingTrail } = useTrail(trailId || "");
  const loading = isCourse ? loadingCourse : loadingTrail;
  const data = isCourse ? course : trail;

  if (loading) {
    return (
      <div className="flex justify-center py-4">
        <Loading color="#ffffff" />
      </div>
    );
  }

  if (!data) {
    return <div className="bg-white rounded-xl flex items-center p-4 gap-4 justify-center text-gray-600 font-mono text-sm">{isCourse ? "Curso não encontrado" : "Trilha não encontrada"}</div>;
  }

  const handleContinue = async () => {
    if (isCourse && courseId) {
      try {
        await enrollInCourse(courseId);
      } catch (err) {
        return;
      }
      navigate(`/course/${courseId}`);
    } else if (trailId) {
      navigate(`/trail/${trailId}`);
    }
  };

  const title = course?.title || trail?.name;
  const img = course?.img || trail?.img || livrosCamaleao;
  const workload = course?.workload;

  return (
    <div className="bg-white rounded-xl flex items-center py-4 px-8 gap-4">
      <Toaster />
      {img && <img src={img} alt={title} className="w-24 h-24 object-contain" />}
      <div className="flex flex-col justify-center flex-1">
        <h4 className="text-xl font-bold font-mono text-gray-800">{title}</h4>
        {workload && <span className="text-sm text-gray-600">{workload}h</span>}
        {showButton && (
          <button onClick={handleContinue} className="mt-2 mx-4 py-2 rounded-full bg-gradient-to-r from-[#1f64bf] to-[#39bfa7] text-white text-xl font-mono font-extrabold cursor-pointer hover:opacity-90">
            {enrolling ? "Matriculando..." : children || "Continuar"}
          </button>
        )}
      </div>
    </div>
  );
}
