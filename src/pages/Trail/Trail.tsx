import { SearchBar } from "@/components/common/SearchBar";
import { Sidebar } from "@/components/common/Sidebar/Sidebar";
import bgImage from "@/assets/images/particles-bg.png";
import CubeIcon from "@/assets/icons/Cuboapagado.png";
import { CourseCard } from "@/components/Course/CourseCard";
import { Loading } from "@/components/common/Loading/Loading";
import { useTrail } from "@/hooks/useTrail";
import { useParams } from "react-router-dom";

export function Trail() {
  const { id } = useParams<{ id: string }>();
  const { trail, loading, error } = useTrail(id!);
  console.log(trail);

  if (loading) return <Loading color="#39BFA7" />;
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

        {loading && <Loading color="#39BFA7" />}
        {error && <p className="text-red-500 text-center">{error}</p>}

        <div className="flex flex-wrap items-start gap-12 mt-50">
          {trail.courses?.content?.map((course) => (
            <CourseCard key={course.id} {...course} img={CubeIcon} />
          ))}
        </div>
      </div>
    </div>
  );
}
