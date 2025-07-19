import React from "react";
import { SearchBar } from "@/components/common/SearchBar";
import { Sidebar } from "@/components/common/Sidebar/Sidebar";
import bgImage from "@/assets/images/particles-bg.png";
import CubeIcon from "@/assets/icons/cuboemprogresso.svg";
import { useUser } from "@/hooks/useUser";

interface Course {
  title: string;
  img: string;
}

function CourseCard({ title, img }: Course) {
  return (
    <div className="flex flex-col items-start">
      <div
        className="rounded-[15px] p-[3px] w-[200px]"
        style={{
          background: "linear-gradient(90deg, #F27B13, #39BFA7, #1F64BF)",
        }}
      >
        <div className="rounded-[12px] px-4 py-2" style={{ backgroundColor: "rgba(242, 242, 242, 0.9)" }}>
          <p className="text-black text-base font-medium">{title}</p>
        </div>
      </div>

      <div className="mt-4 w-[200px]">
        <img src={img} alt={title} className="w-40 h-40 mx-auto" />
      </div>
    </div>
  );
}

export function SelectCourse() {
  const { user } = useUser();

  const courses: Course[] = [
    { title: "Curso de React", img: CubeIcon },
    { title: "Curso de Angular", img: CubeIcon },
    { title: "Curso de Vue", img: CubeIcon },
    { title: "Curso de Svelte", img: CubeIcon },
  ];

  return (
    <div className="min-h-screen flex bg-cover bg-center" style={{ backgroundImage: `url(${bgImage})` }}>
      <div className="shadow-md fixed h-full">
        <Sidebar user={user} />
      </div>

      <div className="flex-1 ml-35 px-6">
        <header className="py-4 shadow-sm mb-6 border-b border-gray-200 flex justify-end w-full">
          <div className="w-md">
            <SearchBar />
          </div>
        </header>

        <div className="flex justify-center text-white mb-10">
          <h1 className="text-[48px] font-semibold">Frontend</h1>
        </div>

        <div className="flex items-start space-x-0 mt-50">
          {courses.map((course, i) => (
            <React.Fragment key={course.title}>
              <CourseCard title={course.title} img={course.img} />
              {i < courses.length - 1 && <div className="border-b border-white opacity-50 w-[40px] h-0 mt-[20px]" />}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
