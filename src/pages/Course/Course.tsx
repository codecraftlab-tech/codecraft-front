import { Sidebar } from "@/components/common/Sidebar";
import bgImage from "@/assets/images/particles-bg.png";
import { SearchBar } from "@/components/common/SearchBar";
import { LessonPanel } from "@/components/Lesson/LessonPanel";
import { CodeEditor } from "@/components/Lesson/CodeEditor";
import { ArrowLeft } from "lucide-react";
import { useCourse } from "@/hooks/useCourse";
import { useParams, useSearchParams } from "react-router-dom";
import { Loading } from "@/components/common/Loading";
import { useEffect, useMemo, useState } from "react";
import { useUnit } from "@/hooks/useUnit";
import { Dropdown } from "@/components/Lesson/Dropdown";
import { Monitor, Book } from "lucide-react";
import { Lesson } from "@/interfaces/Lesson";
import { Button } from "@/components/common/Button";
import { useCompleteLesson } from "@/hooks/useCompleteLesson";
import { CourseCompletionModal } from "@/components/Lesson/CourseCompletionModal";
import { sortItemsByOrder } from "@/utils/sortedItems";

enum Levels {
  BEGINNER = 1,
  BASIC = 2,
  INTERMEDIATE = 3,
  ADVANCED = 4,
}

export function Course() {
  const { id } = useParams<{ id: string }>();
  const { course, loading } = useCourse(id!);
  const [searchParams] = useSearchParams();
  const { completeLesson, isCompleting } = useCompleteLesson();
  const [isCompletionModalOpen, setIsCompletionModalOpen] = useState(false);
  const [isCourseCompleted, setIsCourseCompleted] = useState(false);
  const [selectedUnitIndex, setSelectedUnitIndex] = useState(0);
  const [isUnitDropdownOpen, setIsUnitDropdownOpen] = useState(false);
  const [selectedUnitId, setSelectedUnitId] = useState<string | null>(null);
  const { unit } = useUnit(selectedUnitId ?? "");
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [selectedLessonIndex, setSelectedLessonIndex] = useState(0);
  const [isLessonDropdownOpen, setIsLessonDropdownOpen] = useState(false);
  const [currentQuestionId, setCurrentQuestionId] = useState<string | null>(null);

  const sortedUnits = useMemo(() => {
    if (course?.unitsPage?.content) {
      return sortItemsByOrder(course.unitsPage.content);
    }
    return [];
  }, [course]);

  useEffect(() => {
    if (!course?.unitsPage?.content.length) return;

    const levelParam = searchParams.get("level");
    if (levelParam) {
      const numericLevel = parseInt(levelParam, 10);
      const stringLevel = Object.keys(Levels).find((key) => Levels[key as keyof typeof Levels] === numericLevel);

      if (stringLevel) {
        const targetIndex = course.unitsPage.content.findIndex((u) => (u.level as unknown as string).toUpperCase() === stringLevel.toUpperCase());
        if (targetIndex !== -1) {
          setSelectedUnitId(course.unitsPage.content[targetIndex].id);
          setSelectedUnitIndex(targetIndex);
          return;
        }
      }
    }

    setSelectedUnitId(course.unitsPage.content[0].id);
    setSelectedUnitIndex(0);
  }, [course, searchParams, sortedUnits]);

  useEffect(() => {
    if (unit?.lessonsPage?.content) {
      const sortedLessons = sortItemsByOrder(unit.lessonsPage.content);
      setLessons(sortedLessons);
      setSelectedLessonIndex(0);
    } else {
      setLessons([]);
      setSelectedLessonIndex(0);
    }
  }, [unit]);

  const currentLesson = lessons[selectedLessonIndex];

  const handleNextUnit = () => {
    const isLastUnit = selectedUnitIndex >= (course?.unitsPage?.content.length ?? 0) - 1;

    if (!isLastUnit) {
      const nextUnitIndex = selectedUnitIndex + 1;

      if (!course || !course.unitsPage || !course.unitsPage.content || !course.unitsPage.content[nextUnitIndex]) {
        return;
      }

      const nextUnit = course.unitsPage.content[nextUnitIndex];
      setSelectedUnitIndex(nextUnitIndex);
      setSelectedUnitId(nextUnit.id);
    } else {
      setIsCourseCompleted(true);
      setIsCompletionModalOpen(true);
    }
  };

  const handlePrevLesson = () => setSelectedLessonIndex((prev) => Math.max(prev - 1, 0));

  const handleNextLesson = () => {
    const isLastLessonInUnit = selectedLessonIndex >= lessons.length - 1;

    if (!isLastLessonInUnit) {
      setSelectedLessonIndex((prev) => prev + 1);
    } else {
      handleNextUnit();
    }
  };

  const handleCompleteLesson = async () => {
    if (id && currentLesson?.id) {
      await completeLesson({
        courseId: id,
        lessonId: currentLesson.id,
      });
    }
  };

  const renderLessonPanel = () => {
    if (!currentLesson) {
      return <p className="text-center text-black bg-white h-full font-mono p-4">Nenhuma lição disponível neste módulo.</p>;
    }

    return <LessonPanel lessonId={currentLesson.id} onPrevLesson={handlePrevLesson} onNextLesson={handleNextLesson} disablePrev={selectedLessonIndex === 0} disableNext={isCourseCompleted || isCompleting} onQuestionSelect={setCurrentQuestionId} onCompleteLesson={handleCompleteLesson} />;
  };

  if (loading) return <Loading color="#39BFA7" />;

  return (
    <div className="h-screen flex bg-cover bg-center" style={{ backgroundImage: `url(${bgImage})` }}>
      <div className="shadow-md fixed h-full">
        <Sidebar />
      </div>

      <div className="flex-1 ml-30 px-6 flex flex-col min-h-0">
        <header className="py-4 shadow-sm mb-6 border-b border-gray-200 flex justify-end flex-shrink-0">
          <div className="w-md">
            <SearchBar />
          </div>
        </header>
        
        <div className="flex flex-1 flex-col min-h-0 bg-white" style={{ borderTopLeftRadius: "25px" }}>
          
          <div className="flex gap-4 p-4 flex-shrink-0 border-b border-gray-200">
            <button className="cursor-pointer" onClick={() => window.history.back()} aria-label="Go back">
              <ArrowLeft size={32} />
            </button>
            <h2 className="font-extrabold font-mono text-heading-3">{course?.title.toUpperCase()}</h2>
            <div className="ml-auto">
              <Button 
                btn="btn" 
                btnType="btn-gradient" 
                font="font-mono" 
                text="text-large" 
                style={{ padding: "10px 30px" }} 
                url="/forum"
              >
                Fórum do Curso
              </Button>
            </div>
          </div>

          <div className="flex flex-1 gap-6 min-h-0 bg-gray-200 overflow-hidden">
            <div className="w-3/5 flex flex-col min-h-0">
              {course && (
                <>
                  <div className="flex flex-shrink-0">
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

                  <div className="flex-1 min-h-0 overflow-auto">{renderLessonPanel()}</div>
                </>
              )}
            </div>

            <div className="w-2/5 flex flex-col min-h-0">
              <div className="flex-1 min-h-0">
                <CodeEditor questionId={currentQuestionId ?? undefined} />
              </div>
            </div>

            <CourseCompletionModal isOpen={isCompletionModalOpen} courseName={course?.title ?? ""} />
          </div>
        </div>
      </div>
    </div>
  );
}