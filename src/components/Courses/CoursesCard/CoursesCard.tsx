import { useCourse } from "@/hooks/useCourse";
import { useEnrollment } from "@/hooks/useEnrollment";

interface CoursesCardProps {
  id: string;
  title: string;
  hours: number;
  icon: string;
}

export function CoursesCard({ id, title, hours, icon }: CoursesCardProps) {
  const { enroll, loading: enrolling } = useEnrollment();
  const { course, loading: courseLoading } = useCourse(id);
  const lessonId = course?.unitsPage?.content?.[0]?.id ?? null;

  const handleEnroll = () => {
    if (!lessonId) return;
    enroll(id, lessonId);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 flex items-center w-full max-w-lg">
      <img src={icon} alt={title} className="h-28 w-28 object-contain mr-6" />
      <div className="flex flex-col flex-1 gap-2">
        <h3 className="text-heading-6 font-bold font-mono text-gray-800">{title}</h3>
        <p className="text-sm font-inter text-gray-500">{hours}h</p>
        <button onClick={handleEnroll} disabled={enrolling || courseLoading || !lessonId} className={`mt-4 px-10 py-2 rounded-full bg-gradient-to-r from-sky-500 to-teal-400 text-white font-medium transition w-fit cursor-pointer ${enrolling || courseLoading || !lessonId ? "opacity-50 cursor-not-allowed" : "hover:opacity-90"}`}>
          {enrolling ? "Matriculando..." : courseLoading ? "Carregando..." : "Matricular"}
        </button>
      </div>
    </div>
  );
}
