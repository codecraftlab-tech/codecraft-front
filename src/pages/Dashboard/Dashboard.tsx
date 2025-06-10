import { CardPlaceholder } from "@/components/common/Dashboard/CardPlaceholder";
import { SearchBar } from "@/components/common/SearchBar";
import { Button } from "@/components/common/Button";
import Sidebar from "@/components/common/Sidebar/Sidebar";
import bgImage from "@/assets/images/particles-bg.jpg";
import dashCamaleao from "@/assets/images/camaleao-dash.png";
import { VerticalProgressBar } from "@/components/common/VerticalProgressBar/VerticalProgressBar";
import { DailyLogin } from "@/components/common/Dashboard/DailyLogin";
import { DailyMissions } from "@/components/common/Dashboard/DailyMissions";
import coroaPremium from "@/assets/icons/CoroaPremium2.png";

export function Dashboard() {
  return (
    <div
      className={`min-h-screen flex bg-cover bg-center`}
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      <div className="shadow-md fixed h-full">
        <Sidebar />
      </div>

      <div className="flex-1 ml-110 px-6">
        <header className="py-4 shadow-sm mb-6 border-b border-gray-200 flex justify-end">
          <div className="w-md">
            <SearchBar />
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-15 mb-4">
          <div className="w-full md:col-span-2 lg:col-span-2 rounded-lg bg-white flex">
            <div className="flex flex-col items-left justify-center p-8 gap-4 w-2/3">
              <h1 className="text-heading-2 font-extrabold font-mono">
                Olá, Omar!
              </h1>
              <p className="text-2xl font-inter">
                Você tem 3 novas tarefas, tem muito trabalho para hoje! Então
                vamos começar!
              </p>
              <div className="w-68">
                <Button
                  btn="btn"
                  btnType="btn-gradient"
                  font="font-mono"
                  text="text-large"
                  style={{ width: "100%" }}
                  type="submit"
                >
                  Revisar
                </Button>
              </div>
            </div>
            <div className="w-1/3 flex items-center justify-center -mt-20 -ml-10">
              <img
                className="w-126"
                src={dashCamaleao}
                alt="mascote camaleão"
              />
            </div>
          </div>

          <div>
            <CardPlaceholder width="w-full" height="h-64" />
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-xl font-mono font-bold text-white">
              Desempenho nas Trilhas
            </h2>
            <VerticalProgressBar courseName="React" progress={70} />
            <div className="flex gap-3 mt-4">
              <h2 className="text-xl font-mono font-bold text-white">
                Tutores
              </h2>
              <div className='flex items-center'>
                <img src={coroaPremium} alt="ícone de coroa" className='w-fit h-fit' />
              </div>
            </div>
            <CardPlaceholder width="w-full" height="h-20" />
            <CardPlaceholder width="w-full" height="h-20" />
          </div>

          <div>
            <h2 className="text-xl font-mono font-bold mb-2 text-white">
              Missão diária
            </h2>
            <DailyMissions />
          </div>
          <div className="flex flex-col gap-4">
            <DailyLogin />
            <h2 className="text-xl font-mono font-bold mt-4 text-white">
              Próximos Eventos
            </h2>
            <CardPlaceholder width="w-full" height="h-40" />
            <CardPlaceholder width="w-full" height="h-40" />
          </div>
        </div>
      </div>
    </div>
  );
}
