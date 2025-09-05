import { useCourse } from "@/hooks/useCourse";
import { useEnrollment } from "@/hooks/useEnrollment";
import { useUnit } from "@/hooks/useUnit";
import { CoursesCardProps } from "@/interfaces/CoursesCardProps";

export function CoursesCard({ id, title, hours, icon }: CoursesCardProps) {
  const { enroll, loading: enrolling } = useEnrollment();
  const { course, loading: courseLoading } = useCourse(id);
  const unitId = course?.unitsPage?.content?.[0]?.id ?? null;
  const { unit, loading: unitLoading } = useUnit(unitId ?? "");
  const lessonId = unit?.lessonsPage?.content?.[0]?.id ?? null;

  const handleEnroll = () => {
    if (!lessonId) return;
    enroll(id, lessonId);
  };

  const isLoading = enrolling || courseLoading || unitLoading;
  const isDisabled = isLoading || !lessonId;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 flex items-center w-full max-w-lg">
      <img src={icon} alt={title} className="h-28 w-28 object-contain mr-6" />
      <div className="flex flex-col flex-1 gap-2">
        <h3 className="text-heading-6 font-bold font-mono text-gray-800">{title}</h3>
        <p className="text-sm font-inter text-gray-500">{hours}h</p>
        <button
          onClick={handleEnroll}
          disabled={isDisabled}
          className={`mt-4 text-xl font-mono font-extrabold px-12 py-2 rounded-full bg-gradient-to-r from-sky-500 to-teal-400 text-white transition w-fit
    ${isDisabled ? "opacity-50 cursor-not-allowed" : "hover:opacity-90 cursor-pointer"}`}
        >
          {enrolling ? "Matriculando..." : courseLoading || unitLoading ? "Carregando..." : "Matricular"}
        </button>
      </div>
    </div>
  );
}
