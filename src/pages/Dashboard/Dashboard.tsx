import { SearchBar } from "@/components/common/SearchBar";
import { Sidebar } from "@/components/common/Sidebar/Sidebar";
import bgImage from "@/assets/images/particles-bg.png";
import { VerticalProgressBars } from "@/components/Dashboard/VerticalProgressBar/VerticalProgressBar";
import { DailyLogin } from "@/components/Dashboard/DailyLogin";
import { DailyMissions } from "@/components/Dashboard/DailyMissions";
import coroaPremium from "@/assets/icons/CoroaPremium2.png";
import { UserWelcome } from "@/components/Dashboard/UserWelcome";
import { Calendar } from "@/components/Dashboard/Calendar/Calendar";
import { FutureEvent } from "@/components/Dashboard/FutureEvent/FutureEvent";
import { TutorCard } from "@/components/Dashboard/TutorCard/TutorCard";
import { useEvents } from "@/hooks/useEvents";
import { Loading } from "@/components/common/Loading/Loading";
import { useContext } from "react";
import { AuthContext } from "@/contexts/AuthContext";
import { ChatWidget } from "@/components/Dashboard/ChatWidget";

export function Dashboard() {
  const { loggedInUser, loading } = useContext(AuthContext);
  const { events, loading: eventsLoading, error: eventsError } = useEvents();
  const user = loggedInUser?.user ?? null;

  if (loading) {
    return <Loading color="#39BFA7" />;
  }

  return (
    <div
      className="min-h-screen flex bg-cover bg-center"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      <div className="shadow-md fixed h-full">
        <Sidebar />
      </div>

      <div className="flex-1 ml-115 px-6">
        <header className="py-4 shadow-sm mb-18 border-b border-gray-200 flex justify-end">
          <div className="w-md">
            <SearchBar />
          </div>
        </header>

        <div className="grid grid-cols-3 gap-y-6 gap-x-9 mt-15 mb-4">
          <UserWelcome user={user} />

          <div>
            <Calendar />
          </div>

          <div className="flex flex-col gap-4 mt-3">
            <h2 className="text-xl font-mono font-bold text-white">
              Desempenho nas Trilhas
            </h2>

            {/* Sem título e botão "ver todos" */}
            <VerticalProgressBars
              courses={[
                { courseName: "React", progress: 70 },
                { courseName: "Node.js", progress: 55 },
                { courseName: "Python", progress: 80 },
              ]}
            />

            <div className="flex gap-3 mt-4">
              <h2 className="text-xl font-mono font-bold text-white">Tutores</h2>
              <div className="flex items-center">
                <img
                  src={coroaPremium}
                  alt="ícone de coroa"
                  className="w-fit h-fit"
                />
              </div>
            </div>
            <div className="flex flex-col gap-6">
              <TutorCard
                name="Marcus Tavares"
                trails="Python - JavaScript - UI/UX"
              />
              <TutorCard name="Zé Carlos" trails="Jogos - Algoritmos" />
            </div>
          </div>

          <div className="mt-3">
            <h2 className="text-xl font-mono font-bold mb-2 text-white">
              Missão diária
            </h2>
            <DailyMissions />
          </div>

          <div className="flex flex-col gap-4 mt-16">
            <DailyLogin />
            <h2 className="text-xl font-mono font-bold mt-4 text-white">
              Próximos Eventos
            </h2>

            {eventsLoading && <p className="text-white">Carregando eventos...</p>}
            {eventsError && <p className="text-red-500">{eventsError}</p>}

            {!eventsLoading && !eventsError && (
              <div className="flex flex-col gap-6">
                {events.slice(0, 2).map((event) => (
                  <FutureEvent
                    key={event.id}
                    id={event.id}
                    title={event.title}
                    location={event.location}
                    eventDate={event.eventDate}
                    description={event.description}
                    image={event.image}
                    createdAt={event.createdAt}
                    link={event.link}
                  />
                ))}
              </div>
            )}
          </div>

          <div>
            <ChatWidget />
          </div>
        </div>
      </div>
    </div>
  );
}
