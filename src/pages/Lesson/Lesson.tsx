import { Sidebar } from "@/components/common/Sidebar";
import bgImage from "@/assets/images/particles-bg.png";
import { SearchBar } from "@/components/common/SearchBar";
import { LessonPanel } from "@/components/Lesson/LessonPanel";
import { CodeEditor } from "@/components/Lesson/CodeEditor";
import { ArrowLeft } from "lucide-react";
import { useUser } from "@/hooks/useUser";
import { useUnit } from "@/hooks/useUnit";

export function Lesson() {
  const { user, loading } = useUser();
  const { unit } = useUnit("550e8400-e29b-41d4-a716-446655440011");

  return loading ? (
    <div>
      <p className="text-black">Carregando perfil...</p>
    </div>
  ) : (
    <div className="min-h-screen flex bg-cover bg-center" style={{ backgroundImage: `url(${bgImage})` }}>
      <div className="shadow-md fixed h-full">
        <Sidebar user={user} />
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
            <h2 className="font-extrabold font-mono text-heading-3">{unit?.title.toUpperCase()}</h2>
          </div>
          <div className="flex flex-1 gap-6 bg-gray-200">
            <div className="w-3/5 h-full">
              <LessonPanel />
            </div>
            <div className="w-2/5 h-full">
              <CodeEditor />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
