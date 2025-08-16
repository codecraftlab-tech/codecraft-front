import { SearchBar } from "@/components/common/SearchBar";
import { Sidebar } from "@/components/common/Sidebar/Sidebar";
import bgImage from "@/assets/images/particles-bg.png";
import CubeIcon from "@/assets/icons/Cuboapagado.png";
import { useCourses } from "@/hooks/useCourses";
import { CourseCard } from "@/components/Course/CourseCard";
import { Loading } from "@/components/common/Loading/Loading";

export function SelectCourse() {
  const { courses, loading, error } = useCourses();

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
          <h1 className="text-[48px] font-semibold">Cursos Backend</h1>
        </div>

        {loading && <Loading color="#39BFA7" />}
        {error && <p className="text-red-500 text-center">{error}</p>}

        <div className="flex flex-wrap items-start gap-12 mt-50">
          {courses.map((course) => (
            <CourseCard key={course.id} {...course} img={CubeIcon} />
          ))}
        </div>
      </div>
    </div>
  );
}
