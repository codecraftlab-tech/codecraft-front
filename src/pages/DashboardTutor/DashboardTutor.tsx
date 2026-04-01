import { useState } from "react";
import { HeaderAdminPage } from "@/components/common/HeaderAdminPage/HeaderAdminPage";
import { SidebarTutor } from "@/components/common/SidebarTutor/SidebarTutor";

export function DashboardTutor() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [modalItems, setModalItems] = useState<string[]>([]);

  const cursosMock = ["Curso A", "Curso B", "Curso C", "Curso D"];
  const trilhasMock = ["Trilha 1", "Trilha 2", "Trilha 3", "Trilha 4"];
  const materiaisRecentesMock = ["Material 1", "Material 2", "Material 3"];
  const revisaoPendenteMock = ["Revisão 1", "Revisão 2", "Revisão 3"];
  const mensagensMock = [
    {
      nome: "Francisco Lima",
      data: "15/06/2025, 09:16",
      mensagem:
        "Professor, estou com dificuldade para entender como o for funciona no Python. Poderia me explicar com um exemplo simples?",
    },
    {
      nome: "Matheus Ommar",
      data: "15/06/2025, 15:30",
      mensagem:
        "Notei que ainda tenho dificuldade com funções. O senhor pode indicar mais exercícios ou materiais para praticar?",
    },
    {
      nome: "João Felipe",
      data: "12/06/2025, 16:00",
      mensagem:
        "Gostaria de receber um feedback sobre o meu projeto para saber onde posso melhorar.",
    },
  ];

  const openModal = (title: string, items: string[]) => {
    setModalTitle(title);
    setModalItems(items);
    setModalOpen(true);
  };

  return (
    <div className="w-full min-h-screen flex flex-col bg-[#D9D9D9]">
      <HeaderAdminPage />

      <div className="flex flex-1">
        <div className="h-full sticky top-0">
          <SidebarTutor />
        </div>

        <main className="flex-1 p-8">
          <h1 className="text-3xl font-bold text-black mb-16 mt-4 font-mono">
            Gerenciamento de cursos e trilhas
          </h1>

          <div className="flex gap-12 mb-12">
            <div className="w-[45%] min-h-[200px] bg-[#F2F2F2] p-6 rounded-[5px] shadow-sm font-mono">
              <div className="flex items-center gap-2 mb-4">
                <h2 className="text-lg font-semibold text-black font-inter">
                  Cursos Atribuídos
                </h2>
                <button
                  className="text-[#1F64BF] underline font-bold text-sm"
                  onClick={() => openModal("Cursos Atribuídos", cursosMock)}
                >
                  ver todos
                </button>
              </div>
              <div>
                {cursosMock.slice(0, 3).map((curso, idx) => (
                  <div
                    key={idx}
                    className={`py-2 ${idx < 2 ? "border-b border-gray-300" : ""}`}
                  >
                    {curso}
                  </div>
                ))}
              </div>
            </div>

            <div className="w-[45%] min-h-[200px] bg-[#F2F2F2] p-6 rounded-[5px] shadow-sm font-mono">
              <div className="flex items-center gap-2 mb-4">
                <h2 className="text-lg font-semibold text-black font-inter">
                  Trilhas Atribuídas
                </h2>
                <button
                  className="text-[#1F64BF] underline font-bold text-sm"
                  onClick={() => openModal("Trilhas Atribuídas", trilhasMock)}
                >
                  ver todos
                </button>
              </div>
              <div>
                {trilhasMock.slice(0, 3).map((trilha, idx) => (
                  <div
                    key={idx}
                    className={`py-2 ${idx < 2 ? "border-b border-gray-300" : ""}`}
                  >
                    {trilha}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-12">
            <div className="flex flex-col gap-6 w-[45%]">
              <div className="flex items-center gap-2">
                <h1 className="text-3xl font-bold text-black font-mono">
                  Conteúdo
                </h1>
              </div>

              <div className="min-h-[200px] bg-[#F2F2F2] p-6 rounded-[5px] shadow-sm font-mono">
                <div className="flex items-center gap-2 mb-4">
                  <h2 className="text-lg font-semibold text-black font-inter">
                    Materiais Adicionados Recentemente
                  </h2>
                  <button
                    className="text-[#1F64BF] underline font-bold text-sm"
                    onClick={() =>
                      openModal("Materiais Recentes", materiaisRecentesMock)
                    }
                  >
                    ver todos
                  </button>
                </div>
                <div>
                  {materiaisRecentesMock.slice(0, 3).map((material, idx) => (
                    <div
                      key={idx}
                      className={`py-2 ${idx < 2 ? "border-b border-gray-300" : ""}`}
                    >
                      {material}
                    </div>
                  ))}
                </div>
              </div>

              <div className="min-h-[200px] bg-[#F2F2F2] p-6 rounded-[5px] shadow-sm font-mono">
                <div className="flex items-center gap-2 mb-4">
                  <h2 className="text-lg font-semibold text-black font-inter">
                    Revisão Pendente
                  </h2>
                  <button
                    className="text-[#1F64BF] underline font-bold text-sm"
                    onClick={() => openModal("Revisão Pendente", revisaoPendenteMock)}
                  >
                    ver todos
                  </button>
                </div>
                <div>
                  {revisaoPendenteMock.slice(0, 3).map((item, idx) => (
                    <div
                      key={idx}
                      className={`py-2 ${idx < 2 ? "border-b border-gray-300" : ""}`}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6 w-[45%]">
              <div className="flex items-center gap-2">
                <h1 className="text-3xl font-bold text-black font-mono">
                  Mensagens
                </h1>
                <button
                  className="text-[#1F64BF] underline font-bold text-sm"
                  onClick={() =>
                    openModal(
                      "Mensagens",
                      mensagensMock.map(
                        (m) => `${m.nome} - ${m.data} - ${m.mensagem}`
                      )
                    )
                  }
                >
                  ver todos
                </button>
              </div>

              {mensagensMock.map((mensagem, idx) => (
                <div
                  key={idx}
                  className="min-h-[120px] bg-[#F2F2F2] p-6 rounded-[5px] shadow-sm font-mono cursor-pointer flex flex-col"
                  onClick={() => console.log("Mensagem clicada:", mensagem)}
                >
                  <p className="font-bold text-black text-lg">{mensagem.nome}</p>
                  <p className="text-gray-500 text-xs">{mensagem.data}</p>
                  <p className="text-gray-700 mt-2 text-sm">{mensagem.mensagem}</p>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm z-50">
          <div className="bg-[#F2F2F2] rounded-[15px] p-6 w-[600px] h-[600px] flex flex-col shadow-lg">
            <h2 className="text-2xl font-bold text-black mb-4">{modalTitle}</h2>
            <div className="flex-1 overflow-y-auto pr-2">
              {modalItems.map((item, idx) => (
                <div
                  key={idx}
                  className={`py-2 ${
                    idx < modalItems.length - 1 ? "border-b border-gray-300" : ""
                  }`}
                >
                  {item}
                </div>
              ))}
            </div>

            <div className="flex justify-center mt-6">
              <div
                className="rounded-[50px] p-[3px] transition-all duration-300 hover:opacity-90"
                style={{
                  background:
                    "linear-gradient(90deg, #F27B13, #39BFA7, #1F64BF)",
                  width: "120px",
                  height: "40px",
                }}
              >
                <div
                  className="rounded-[50px] w-full h-full flex items-center justify-center cursor-pointer"
                  style={{ backgroundColor: "#FFFFFF" }}
                  onClick={() => setModalOpen(false)}
                >
                  <p className="text-black text-sm font-mono">sair</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
