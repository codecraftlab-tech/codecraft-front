import { Loading } from "@/components/common/Loading";
import { useAllCoursesProgress } from "@/hooks/useCoursesProgress";

export function VerticalProgressBars() {
  const { coursesProgress, loading, error } = useAllCoursesProgress();

  if (loading) {
    return (
      <div className="bg-white p-4 rounded-md shadow-md w-full h-[280px] flex justify-center items-center">
        <Loading color="#39BFA7" />
      </div>
    );
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  return coursesProgress.length > 0 ? (
    <div className="bg-white p-4 rounded-md shadow-md w-full">
      <h2 className="text-lg font-bold font-mono text-black mb-4">Cursos mais acessados</h2>
      <div className="flex gap-10 justify-start">
        {coursesProgress.slice(0, 9).map((course) => {
          const barHeight = 190;
          const barWidth = 32;
          const normalizedProgress = Math.max(0, Math.min(100, course.progress));
          const fillHeight = (normalizedProgress / 100) * barHeight;

          return (
            <div key={course.course.id} className="flex flex-col items-center" style={{ width: `${barWidth}px` }}>
              <div className="mb-1 text-sm font-bold text-gray-700">{normalizedProgress}%</div>
              <div className="relative rounded-md overflow-hidden bg-gray-200" style={{ width: `${barWidth}px`, height: `${barHeight}px` }}>
                <div
                  className="absolute bottom-0 left-0 w-full rounded-md"
                  style={{
                    height: `${fillHeight}px`,
                    background: "linear-gradient(to top, #39BFA7, #F27B13)",
                    transition: "height 0.5s ease",
                  }}
                />
              </div>
              <div className="mt-1 text-center text-xs font-semibold text-gray-800">{course.course.title}</div>
            </div>
          );
        })}
      </div>
    </div>
  ) : (
    <div className="bg-white p-4 rounded-md shadow-md w-full h-[280px] flex flex-col justify-center items-center">
      <p className="text-gray-500 italic">Nenhum curso em progresso.</p>
    </div>
  );
}
