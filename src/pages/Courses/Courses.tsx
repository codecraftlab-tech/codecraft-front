import { SearchBar } from "@/components/common/SearchBar";
import { Sidebar } from "@/components/common/Sidebar";
import bgImage from "@/assets/images/particles-bg.png";
import { CoursesCard } from "@/components/Courses/CoursesCard";
import { useCourses } from "@/hooks/useCourses";
import CubeIcon from "@/assets/icons/Cuboapagado.png";
import CuboEmProgresso from "@/assets/icons/cuboemprogresso.svg";
import CuboConcluido from "@/assets/icons/cuboconcluido.svg";
import { Loading } from "@/components/common/Loading";
import { FiSearch } from "react-icons/fi";
import { useEffect, useMemo, useState } from "react";
import { useTrails } from "@/hooks/useTrails";
import { useTrail } from "@/hooks/useTrail";
import { Toaster } from "react-hot-toast";
import { useEnrollment } from "@/hooks/useEnrollment";
import { useAllCoursesProgress } from "@/hooks/useCoursesProgress";

const statusImageMap = {
  NOT_STARTED: CubeIcon,
  IN_PROGRESS: CuboEmProgresso,
  COMPLETED: CuboConcluido,
};

export function Courses() {
  const { courses, loading, error } = useCourses();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTrailId, setSelectedTrailId] = useState<string>("");
  const { trails } = useTrails();
  const { trail, loading: trailLoading, error: trailError } = useTrail(selectedTrailId);
  const { coursesProgress, loading: progressLoading } = useAllCoursesProgress();
  const displayedCourses = selectedTrailId ? trail?.courses?.content || [] : courses;
  const filteredCourses = displayedCourses.filter((course) => course.title.toLowerCase().includes(searchTerm.toLowerCase()));
  const { enrollments, enrollInCourse, loading: enrolling } = useEnrollment();
  const [localEnrollments, setLocalEnrollments] = useState(enrollments);
  const isPageLoading = loading || trailLoading || progressLoading;

  const progressMap = useMemo(() => {
    const map = new Map();
    coursesProgress.forEach((progress) => {
      map.set(progress.course.id, progress);
    });
    return map;
  }, [coursesProgress]);

  useEffect(() => {
    setLocalEnrollments(enrollments);
  }, [enrollments]);

  const handleEnroll = async (courseId: string) => {
    if (localEnrollments.some((e) => e.courseId === courseId)) return;

    try {
      const newEnrollment = await enrollInCourse(courseId);
      setLocalEnrollments((prev) => [...prev, newEnrollment]);
    } catch (err) {
      console.error("Erro ao matricular:", err);
    }
  };

  return (
    <div
      className="min-h-screen flex bg-cover bg-center"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      <div className="shadow-md fixed h-full">
        <Toaster />
        <Sidebar />
      </div>
      <div className="flex-1 ml-30 px-6">
        <header className="py-4 shadow-sm border-b border-gray-200 flex justify-end">
          <div className="w-md">
            <SearchBar />
          </div>
        </header>
        <section className="p-8">
          <div className="bg-white rounded-lg shadow-md py-8 px-10 mb-8 flex">
            <div className="flex-1">
              <h2 className="text-heading-2 font-extrabold mb-2 font-mono">Cursos</h2>
              <p className="text-gray-600 font-inter text-heading-6">Navegue pelos cursos e decida por onde quer começar!</p>
            </div>
            <div className="flex gap-6 items-center">
              <div className="relative flex-1">
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <FiSearch className="h-5 w-5" />
                </div>
                <input type="text" placeholder="Buscar curso" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full py-2 px-16 rounded-full font-inter text-xl border border-gray-200 bg-[#e8e4e4] text-gray-800 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent" />
              </div>
              <div>
                <select value={selectedTrailId} onChange={(e) => setSelectedTrailId(e.target.value)} className="border rounded-lg py-2 px-2 font-mono text-lg bg-[#F7963D] text-white cursor-pointer">
                  <option value="">Trilha</option>
                  {trails.map((trail) => (
                    <option key={trail.id} value={trail.id}>
                      {trail.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
          {isPageLoading && <Loading color="#39BFA7" />}
          {(error || trailError) && <p className="text-red-500">{error || trailError}</p>}
          {!isPageLoading && !error && !trailError && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 justify-items-center mt-16">
              {filteredCourses.length > 0 ? (
                filteredCourses.map((course) => {
                  const progressInfo = progressMap.get(course.id);
                  const status = progressInfo?.status || "NOT_STARTED";
                  const cardIcon = statusImageMap[status as keyof typeof statusImageMap];
                  return <CoursesCard key={course.id} id={course.id} title={course.title} hours={course.workload} icon={cardIcon} isLoading={enrolling} isEnrolled={localEnrollments.some((e) => e.courseId === course.id)} onEnroll={handleEnroll} />;
                })
              ) : (
                <p className="bg-white py-20 px-40 font-inter rounded-2xl text-gray-500 col-span-full">Nenhum curso encontrado.</p>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
