import { Sidebar } from "@/components/common/Sidebar";
import bgImage from "@/assets/images/particles-bg.png";
import { SearchBar } from "@/components/common/SearchBar";
import { LessonPanel } from "@/components/Lesson/LessonPanel";
import { CodeEditor } from "@/components/Lesson/CodeEditor";
import { ArrowLeft } from "lucide-react";
import { useCourse } from "@/hooks/useCourse";
import { useParams } from "react-router-dom";
import { Loading } from "@/components/common/Loading";
import { useEffect, useState } from "react";
import { useUnit } from "@/hooks/useUnit";
import { Dropdown } from "@/components/Lesson/Dropdown";
import { Monitor, Book } from "lucide-react";
import { Lesson } from "@/interfaces/Lesson";
import { Link } from "react-router-dom";

export function Course() {
  const { id } = useParams<{ id: string }>();
  const { course, loading } = useCourse(id!);

  const [selectedUnitIndex, setSelectedUnitIndex] = useState(0);
  const [isUnitDropdownOpen, setIsUnitDropdownOpen] = useState(false);
  const [selectedUnitId, setSelectedUnitId] = useState<string | null>(null);

  const { unit } = useUnit(selectedUnitId ?? "");

  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [selectedLessonIndex, setSelectedLessonIndex] = useState(0);
  const [isLessonDropdownOpen, setIsLessonDropdownOpen] = useState(false);

  const [isQuestionPanel, setIsQuestionPanel] = useState(false);
  const [currentQuestionId, setCurrentQuestionId] = useState<string | null>(null);

  useEffect(() => {
    if (course?.unitsPage?.content.length) {
      setSelectedUnitId(course.unitsPage.content[0].id);
      setSelectedUnitIndex(0);
    }
  }, [course]);

  useEffect(() => {
    if (unit?.lessonsPage?.content) {
      setLessons(unit.lessonsPage.content);
      setSelectedLessonIndex(0);
    } else {
      setLessons([]);
      setSelectedLessonIndex(0);
    }
  }, [unit]);

  const currentLesson = lessons[selectedLessonIndex];

  const handlePrevLesson = () => {
    setSelectedLessonIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleNextLesson = () => {
    setSelectedLessonIndex((prev) => Math.min(prev + 1, lessons.length - 1));
  };

  const renderLessonPanel = () => {
    if (!currentLesson) {
      return <p className="text-center text-black bg-white h-full font-mono p-4">Nenhuma lição disponível neste módulo.</p>;
    }

    return <LessonPanel lessonId={currentLesson.id} onPrevLesson={handlePrevLesson} onSlideChange={setIsQuestionPanel} onNextLesson={handleNextLesson} disablePrev={selectedLessonIndex === 0} disableNext={selectedLessonIndex === lessons.length - 1} onQuestionSelect={setCurrentQuestionId} />;
  };

  return loading ? (
    <Loading color="#39BFA7" />
  ) : (
    <div className="min-h-screen flex bg-cover bg-center" style={{ backgroundImage: `url(${bgImage})` }}>
      <div className="shadow-md fixed h-full">
        <Sidebar />
      </div>
      <div className="flex-1 ml-30 px-6 flex flex-col">
        <header className="py-4 shadow-sm mb-6 border-b border-gray-200 flex justify-end">
          <div className="w-md">
            <SearchBar />
          </div>
        </header>
        <div className="flex flex-col flex-1 bg-white">
          <div className="flex gap-4 p-4">
            <button className="cursor-pointer" onClick={() => window.history.back()} aria-label="Go back">
              <ArrowLeft size={32} />
            </button>
            <h2 className="font-extrabold font-mono text-heading-3">{course?.title.toUpperCase()}</h2>
            <Link to={`/forum/${course?.id}`} className="bg-[#F27B13] text-white ml-auto font-mono font-bold px-4 py-2 rounded cursor-pointer flex items-center hover:bg-[#F7963D]">
              Fórum do Curso
            </Link>
          </div>
          <div className="flex flex-1 gap-6 bg-gray-200">
            <div className="w-3/5 h-full">
              <div className="h-full flex flex-col">
                {course && (
                  <>
                    <div className="flex">
                      <Dropdown
                        label="Módulos"
                        items={course.unitsPage?.content ?? []}
                        currentIndex={selectedUnitIndex}
                        isOpen={isUnitDropdownOpen}
                        onToggle={() => setIsUnitDropdownOpen((prev) => !prev)}
                        onClose={() => setIsUnitDropdownOpen(false)}
                        onSelect={(index) => {
                          setSelectedUnitIndex(index);
                          setSelectedUnitId(course.unitsPage!.content[index].id);
                          setIsUnitDropdownOpen(false);
                        }}
                        getItemLabel={(unit) => unit.title}
                        icon={Book}
                        bgColor=""
                        dropdownColor="#020C27"
                        textColor="#FFFFFF"
                        hoverColor="#F27B13"
                        titleColor=""
                        withDividers
                      />
                      <Dropdown
                        label="Lições"
                        items={lessons}
                        currentIndex={selectedLessonIndex}
                        isOpen={isLessonDropdownOpen}
                        onToggle={() => setIsLessonDropdownOpen((prev) => !prev)}
                        onClose={() => setIsLessonDropdownOpen(false)}
                        onSelect={(index) => {
                          setSelectedLessonIndex(index);
                          setIsLessonDropdownOpen(false);
                        }}
                        getItemLabel={(lesson) => lesson.title}
                        icon={Monitor}
                        bgColor="#F27B13"
                        dropdownColor="#F7963D"
                        textColor="#000000"
                        hoverColor="#FFFFFF"
                        titleColor="#FFFFFF"
                      />
                    </div>
                    {renderLessonPanel()}
                  </>
                )}
              </div>
            </div>
            <div className="w-2/5 h-full">
              <CodeEditor disabled={!isQuestionPanel} questionId={currentQuestionId ?? undefined} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
