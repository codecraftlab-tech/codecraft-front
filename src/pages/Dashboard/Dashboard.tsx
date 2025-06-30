import { CardPlaceholder } from "@/components/Dashboard/CardPlaceholder";
import { SearchBar } from "@/components/common/SearchBar";
import { Sidebar } from "@/components/common/Sidebar/Sidebar";
import bgImage from "@/assets/images/particles-bg.jpg";
import { VerticalProgressBar } from "@/components/Dashboard/VerticalProgressBar/VerticalProgressBar";
import { DailyLogin } from "@/components/Dashboard/DailyLogin";
import { DailyMissions } from "@/components/Dashboard/DailyMissions";
import coroaPremium from "@/assets/icons/CoroaPremium2.png";
import { UserWelcome } from "@/components/Dashboard/UserWelcome";
import { useUser } from "@/hooks/useUser";

export function Dashboard() {
  const { user, loading } = useUser();

  return loading ? (
    <div>
      <p className="text-black">Carregando perfil...</p>
    </div>
  ) : (
    <div
      className={`min-h-screen flex bg-cover bg-center`}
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
            <CardPlaceholder width="w-112" height="h-90 absolute top-28" />
          </div>

          <div className="flex flex-col gap-4 mt-3">
            <h2 className="text-xl font-mono font-bold text-white">Desempenho nas Trilhas</h2>
            <VerticalProgressBar courseName="React" progress={70} />
            <div className="flex gap-3 mt-4">
              <h2 className="text-xl font-mono font-bold text-white">Tutores</h2>
              <div className="flex items-center">
                <img src={coroaPremium} alt="ícone de coroa" className="w-fit h-fit" />
              </div>
            </div>
            <div className="flex flex-col gap-6">
              <CardPlaceholder width="w-full" height="h-22" />
              <CardPlaceholder width="w-full" height="h-22" />
            </div>
          </div>

          <div className="mt-3">
            <h2 className="text-xl font-mono font-bold mb-2 text-white">Missão diária</h2>
            <DailyMissions />
          </div>
          <div className="flex flex-col gap-4 mt-16">
            <DailyLogin />
            <h2 className="text-xl font-mono font-bold mt-4 text-white">Próximos Eventos</h2>
            <div className="flex flex-col gap-7">
              <CardPlaceholder width="w-full" height="h-34" />
              <CardPlaceholder width="w-full" height="h-34" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
