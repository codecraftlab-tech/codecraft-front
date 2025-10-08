import { SearchBar } from "@/components/common/SearchBar";
import { Sidebar } from "@/components/common/Sidebar/Sidebar";
import bgImage from "@/assets/images/particles-bg.png";
import CubeIcon from "@/assets/icons/Cuboapagado.png";
import CuboEmProgresso from "@/assets/icons/cuboemprogresso.svg";
import CuboConcluido from "@/assets/icons/cuboconcluido.svg";
import { CourseCard } from "@/components/Course/CourseCard";
import { Loading } from "@/components/common/Loading/Loading";
import { useTrail } from "@/hooks/useTrail";
import { useParams } from "react-router-dom";
import { useAllCoursesProgress } from "@/hooks/useCoursesProgress";
import { useMemo } from "react";

const statusImageMap = {
  NOT_STARTED: CubeIcon,
  IN_PROGRESS: CuboEmProgresso,
  COMPLETED: CuboConcluido,
};

export function Trail() {
  const { id } = useParams<{ id: string }>();
  const { trail, loading: trailLoading, error } = useTrail(id!);
  const { coursesProgress, loading: progressLoading } = useAllCoursesProgress();

  const progressMap = useMemo(() => {
    const map = new Map();
    coursesProgress.forEach((progress) => {
      map.set(progress.course.id, progress);
    });
    return map;
  }, [coursesProgress]);

  if (trailLoading || progressLoading) return <Loading color="#39BFA7" />;
  if (error) return <p className="text-red-500 text-center">{error}</p>;
  if (!trail) return <p className="text-center text-white">Trilha não encontrada</p>;

  return (
    <div className="min-h-screen flex bg-cover bg-center" style={{ backgroundImage: `url(${bgImage})` }}>
      <div className="shadow-md fixed h-full">
        <Sidebar />
      </div>

      <div className="flex-1 ml-35 px-6">
        <header className="py-4 shadow-sm mb-6 border-b border-gray-200 flex justify-end w-full">
          <div className="w-md">
            <SearchBar />
          </div>
        </header>

        <div className="flex justify-center text-white mb-10">
          <h1 className="text-[48px] font-semibold">{trail.name}</h1>
        </div>

        <div className="flex flex-wrap items-start gap-12 mt-50">
          {trail.courses?.content?.map((course) => {
            const progressInfo = progressMap.get(course.id);
            const status = progressInfo?.status || "NOT_STARTED";
            const cardImage = statusImageMap[status as keyof typeof statusImageMap];
            return <CourseCard key={course.id} {...course} img={cardImage} status={status} />;
          })}
        </div>
      </div>
    </div>
  );
}
