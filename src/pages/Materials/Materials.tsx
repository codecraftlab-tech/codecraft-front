import { SearchBar } from "@/components/common/SearchBar";
import { Sidebar } from "@/components/common/Sidebar";
import bgImage from "@/assets/images/particles-bg.png";
import { FiSearch, FiArrowLeft } from "react-icons/fi";
import { useState } from "react";
import { useCourses } from "@/hooks/useCourses";
import { useEnrollment } from "@/hooks/useEnrollment";
import { Toaster } from "react-hot-toast";
import { Loading } from "@/components/common/Loading";

export function Materials() {
  const { courses, loading: loadingCourses, error } = useCourses();
  const { enrollments, loading: loadingEnrollments } = useEnrollment();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCourseId, setSelectedCourseId] = useState<string>("");
  const enrolledCourseIds = enrollments.map((e) => e.courseId);
  const enrolledCourses = courses.filter((c) => enrolledCourseIds.includes(c.id));
  const displayedCourses = selectedCourseId ? enrolledCourses.filter((c) => c.id === selectedCourseId) : enrolledCourses;
  const filteredCourses = displayedCourses.filter((course) => course.title.toLowerCase().includes(searchTerm.toLowerCase()));

  if (loadingCourses || loadingEnrollments) {
    return <Loading color="#ffffff" />;
  }

  if (error) {
    return <div className="text-red-500">{error}</div>;
  }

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
      <div className="flex-1 ml-40">
        <header className="py-4 shadow-sm border-b border-gray-200 flex justify-end">
          <div className="w-md">
            <SearchBar />
          </div>
        </header>
        <section className="py-8">
          <div className="bg-white py-6 px-10 flex justify-between border-b-60 border-[#D9D9D9]">
            <div className="flex items-center gap-4">
              <button onClick={() => window.history.back()} className="p-2 rounded-full hover:bg-gray-100 transition cursor-pointer">
                <FiArrowLeft className="h-6 w-6 text-gray-700" />
              </button>
              <h2 className="text-heading-2 font-extrabold mb-2 font-mono uppercase">Materiais</h2>
            </div>
            <div className="flex gap-6 items-center">
              <div className="relative">
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  <FiSearch className="h-5 w-5" />
                </div>
                <input type="text" placeholder="Buscar materiais" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full py-2 px-8 rounded-full font-inter text-xl border border-gray-200 bg-[#F2F2F2] text-gray-800 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent" />
              </div>
              <div>
                <select value={selectedCourseId} onChange={(e) => setSelectedCourseId(e.target.value)} className="border py-2 px-2 font-mono text-lg bg-[#F7963D] rounded-lg text-white cursor-pointer">
                  <option value="">Curso</option>
                  {enrolledCourses.map((course) => (
                    <option key={course.id} value={course.id}>
                      {course.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="grid">
            {filteredCourses.length > 0 ? (
              filteredCourses.map((course, index) => (
                <div key={course.id} className={`flex items-center justify-between py-6 px-14 ${index % 2 === 0 ? "bg-white" : "bg-[#F2F2F2]"}`}>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-extrabold font-mono text-xl">{course.title}</h3>
                    <p className="font-inter text-md">{course.description}</p>
                  </div>
                  <button className="py-3 px-12 rounded-full bg-gradient-to-r from-[#1f64bf] to-[#39bfa7] text-white text-xl font-mono font-extrabold cursor-pointer hover:opacity-90">Baixar</button>
                </div>
              ))
            ) : (
              <p className="bg-white text-gray-500 col-span-full font-inter text-center py-10">Nenhum curso encontrado.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
