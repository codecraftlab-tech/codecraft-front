import { useState} from "react";
import { HeaderAdminPage } from "@/components/common/HeaderAdminPage/HeaderAdminPage";
import { SidebarTutor } from "@/components/common/SidebarTutor/SidebarTutor";
import { ArrowUp } from "lucide-react";
import { UserStatsBar } from "@/components/common/UserStatsBar/UserStatsBar";
import { VerticalProgressBars } from "@/components/Dashboard/VerticalProgressBar/VerticalProgressBar";
import { useUserManagement } from "@/hooks/useUserManagement";
import { useOverview } from "@/hooks/useOverview";
import { useCourseStatus } from "@/hooks/useCourseStatus";

// Interfaces e Componentes Auxiliares
interface ListItemProps {
  title: string;
  items: string[];
}
const ListItem = ({ title, items }: ListItemProps) => (
  <div className="bg-white p-6 rounded-md flex-[0_0_48%] min-w-[200px] h-auto max-h-[230px] overflow-y-auto">
    <h3 className="text-lg font-semibold mb-4 font-inter">{title}</h3>
    <div className="flex flex-col">
      {items.map((item, idx, arr) => (
        <div key={idx} className={`flex justify-between py-2 ${idx < arr.length - 1 ? "border-b border-gray-300" : ""}`} >
          <span className="text-[#242424] truncate" title={item}> {item} </span>
        </div>
      ))}
    </div>
  </div>
);

interface ListItemWithDetailProps {
  title: string;
  items: any[];
  detailLabel?: string;
  detailValue?: string;
}
const ListItemWithDetail = ({ title, items, detailLabel, detailValue }: ListItemWithDetailProps) => (
  <div className="bg-white p-6 rounded-md mb-6 flex-[0_0_48%] min-w-[200px] h-auto max-h-[230px] overflow-y-auto">
    <h3 className="text-lg font-semibold text-black mb-4 font-inter">{title}</h3>
    <div className="flex flex-col">
      {items.map((u, idx) => (
        <div key={idx} className={`flex justify-between py-2 ${idx < items.length - 1 ? "border-b border-gray-300" : ""}`} >
          <span className="text-[#242424]">{u.nome || u.name}</span>
          <span className="text-[#6E7485] truncate" title={detailValue ? detailValue : (detailLabel ? u[detailLabel] : '')} >
            {detailLabel ? u[detailLabel] : detailValue}
          </span>
        </div>
      ))}
    </div>
  </div>
);

interface ListCourseProps {
  title: string;
  items: { courseName: string, progress: number }[];
}
const ListCourse = ({ title, items }: ListCourseProps) => (
  <div className="bg-white p-6 rounded-md mt-6 w-full">
    <h3 className="text-lg font-semibold text-black mb-4 font-inter">{title}</h3>
    <div className="flex flex-col">
      {items.map((curso, idx) => (
        <div key={idx} className={`flex justify-between py-2 ${idx < 2 ? "border-b border-gray-300" : ""}`} >
          <span className="text-[#242424]">{curso.courseName}</span>
          <span className="text-[#6E7485]">{curso.progress}% concluído</span>
        </div>
      ))}
    </div>
  </div>
);

export function DashboardAdmin() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  const currentDate = new Date();
  const [selectedYear] = useState(currentDate.getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(currentDate.getMonth() + 1);
  const monthNames = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
  const currentMonthName = monthNames[selectedMonth - 1];

  const {
    ultimosUsuarios,
    inativos,
    maisAtivos,
    userStats,
    loading: userLoading,
    error: userError,
  } = useUserManagement();

  const {
    data: overviewData,
    loading: overviewLoading,
    error: overviewError,
  } = useOverview(selectedYear, selectedMonth);

  const {
    courses: courseStatus,
    loading: coursesLoading,
    error: coursesError,
  } = useCourseStatus();

  const cardData = overviewData ? [
    { number: overviewData.registeredUsers, label: "Usuários cadastrados" },
    { number: overviewData.activeTrails, label: "Trilhas ativas" },
    { number: overviewData.registeredTutors, label: "Tutores cadastrados" },
    { number: overviewData.access, label: "Acessos" },
    { number: overviewData.newUsers, label: "Novos usuários" },
  ] : [];

  const cursosMaisAcessados = courseStatus.map(course => ({
    courseName: course.courseName,
    progress: course.finishedPercentage
  }));
  
  const painelButtons = ["Enviar aviso global", "Ver Logs de Atividade", "Modo manutenção", "Aprovar tutores", "Desativar usuário", "Revisar conteúdos", "Zerar notificações", "Exportar relatório"];
  const topEngajamento = [{ nome: "Paulo Henrique", engajamento: 95 }, { nome: "Fernanda Lima", engajamento: 91 }, { nome: "Lucas Silva", engajamento: 89 }];
  const aprovacaoRecente = [{ nome: "Bianca Costa", data: "10/06" }, { nome: "Carlos Mendes", data: "07/06" }, { nome: "Fernanda Rocha", data: "03/06" }];
  const feedbacks = ["“As aulas de SQL estão muito bem explicadas!” – João Silva", "“Gostaria de mais exercícios práticos.” – Maria Souza", "“O tutor Pedro foi super atencioso.” – Carlos Lima"];
  const denuncias = ["Conteúdo inapropriado no fórum – Post #1327", 'Aula sem áudio: “APIs com Express”', "Comportamento inadequado em chat – usuário @dev_leo"];
  const materiaisRecentes = ["Introdução ao GraphQL", "Guia prático de React", "Segurança digital para iniciantes"];
  const revisaoPendente = ["Tutorial: Fundamentos de Vue", "Aula: Estruturas Condicionais (Python)", 'Post: "Dúvida sobre promessas no JS"'];
  const topicosAcessados = ["Como criar um CRUD com Node.js", "Dúvidas sobre responsividade CSS", "Melhor forma de aprender algoritmos"];

  if (userLoading || overviewLoading || coursesLoading) {
    return <p>Carregando dados do painel...</p>;
  }

  if (userError) {
    return <p>Erro ao carregar os dados de usuários: {userError}</p>;
  }

  if (overviewError) {
    return <p>Erro ao carregar os dados de visão geral: {overviewError}</p>;
  }

  if (coursesError) {
    return <p>Erro ao carregar os dados dos cursos: {coursesError}</p>;
  }

  const maisAtivosComPorcentagem = maisAtivos.map(user => ({
      ...user,
      engajamento: `${user.engajamento.toFixed(2)}%`
  }));

  return (
    <div className="w-full min-h-screen flex flex-col bg-[#D9D9D9]">
      <HeaderAdminPage />
      <div className="flex flex-1">
        <div className="h-full sticky top-0"><SidebarTutor /></div>
        <main className="flex-1 p-8 mt-12">
          <div className="flex justify-between items-center mb-12">
            <h1 className="text-3xl font-bold font-mono text-black">Visão Geral</h1>
            <div className="relative">
              <button
                className="flex items-center justify-between bg-[#F7963D] text-white font-bold px-4 py-2 rounded-md w-full"
                onClick={toggleDropdown}
              >
                <span>{currentMonthName}</span>
                <ArrowUp
                  className={`w-4 h-4 ml-2 transition-transform ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {dropdownOpen && (
                <div className="absolute top-full left-0 w-full bg-[#F7963D] rounded-md z-10">
                  {monthNames.map((month, index) => (
                    <div
                      key={month}
                      className="px-4 py-2 cursor-pointer text-white hover:opacity-80"
                      onClick={() => {
                        setSelectedMonth(index + 1);
                        toggleDropdown();
                      }}
                    >
                      {month}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="flex gap-6 mb-12 flex-wrap">
            {cardData.map((card, idx) => (<div key={idx} className="flex-1 min-w-[150px] h-[14vh] bg-white flex flex-col items-center justify-center"><p className="text-3xl font-bold font-mono text-black">{card.number}</p><p className="text-sm font-medium font-inter text-gray-600 mt-1 text-center">{card.label}</p></div>))}
          </div>
          <div className="flex gap-6 flex-wrap mb-6">
            <div className="flex-1 min-w-[300px] flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <h2 className="text-3xl font-bold font-mono text-black">Gestão de Usuários</h2>
                <button className="text-[#1F64BF] underline font-bold text-sm">ver todos</button>
              </div>
              <ListItemWithDetail title="Últimos Usuários Cadastrados" items={ultimosUsuarios} detailLabel="email" />
              <div className="flex gap-6 flex-wrap w-full mb-6">
                <ListItemWithDetail title="Mais Ativos" items={maisAtivosComPorcentagem} detailLabel="engajamento" />
                <ListItemWithDetail title="Inativos há mais de 30 dias" items={inativos} detailLabel="ultimoAcesso" />
              </div>
              <UserStatsBar estudantes={userStats.estudantes} tutores={userStats.tutores} adms={userStats.adms} />
              <div className="mt-6 flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <h2 className="text-3xl font-bold font-mono text-black">Conteúdo</h2>
                  <button className="text-[#1F64BF] underline font-bold text-sm">ver todos</button>
                </div>
                <div className="flex flex-col gap-6">
                  <ListItem title="Materiais adicionados recentemente" items={materiaisRecentes} />
                  <div className="flex gap-6 flex-wrap">
                    <ListItem title="Revisão pendente" items={revisaoPendente} />
                    <ListItem title="Tópicos mais acessados" items={topicosAcessados} />
                  </div>
                  <div className="flex flex-col gap-4 mt-6">
                    <div className="flex items-center justify-between">
                      <h2 className="text-3xl font-bold font-mono text-black">Tutores</h2>
                      <button className="text-[#1F64BF] underline font-bold text-sm">ver todos</button>
                    </div>
                    <div className="flex gap-6 flex-wrap">
                      <div className="bg-white p-6 rounded-md flex-[0_0_48%] min-w-[200px] h-auto overflow-hidden">
                        <h3 className="text-lg font-semibold font-inter mb-4">Tutores com maior engajamento</h3>
                        <div className="flex flex-col">
                          {topEngajamento.map((tutor, idx) => (
                            <div key={idx} className={`flex justify-between py-2 ${idx < topEngajamento.length - 1 ? "border-b border-gray-300" : ""}`}>
                              <span className="text-[#242424]">{tutor.nome}</span>
                              <span className="text-[#6E7485]">{tutor.engajamento}%</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <ListItemWithDetail title="Aprovação recente" items={aprovacaoRecente} detailLabel="data" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-1 min-w-[300px] flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <h2 className="text-3xl font-bold font-mono text-black">Monitoramento de Trilhas</h2>
                <button className="text-[#1F64BF] underline font-bold text-sm">ver todos</button>
              </div>
              <div className="mt-8">
                <VerticalProgressBars courses={cursosMaisAcessados} />
              </div>
              <ListCourse title="Taxa de Conclusão" items={cursosMaisAcessados.slice(0, 3)} />
              <h2 className="text-3xl font-bold font-mono text-black mt-15">Painel de Controle</h2>
              <div className="w-full p-6 mt-2 rounded-md flex flex-wrap gap-6" style={{ backgroundColor: "rgba(242, 242, 242, 0.2)", border: "3px solid #1F64BF", borderRadius: "5px", minHeight: "440px", }}>
                {painelButtons.map((title, idx) => (<button key={idx} className="flex-[0_0_48%] py-5 font-semibold text-white text-sm rounded-[50px] transition-all duration-300 hover:scale-105 hover:backdrop-blur-sm" style={{ background: "linear-gradient(90deg, #1F64BF 0%, #39BFA7 100%)" }}>{title}</button>))}
              </div>
              <div className="mt-6 flex flex-col gap-4">
                <div className="flex items-center gap-6">
                  <h2 className="text-3xl font-bold font-mono text-black mt-7">Feedback e denúncias</h2>
                  <button className="text-[#1F64BF] underline font-bold text-sm mt-7">ver todos</button>
                </div>
                <div className="flex gap-6 flex-wrap mt-2">
                  <ListItem title="Últimos Feedbacks dos alunos" items={feedbacks} />
                  <ListItem title="Denúncias recentes" items={denuncias} />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}