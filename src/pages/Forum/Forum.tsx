import { useState } from "react";
import { SearchBar } from "@/components/common/SearchBar";
import { Sidebar } from "@/components/common/Sidebar/Sidebar";
import bgImage from "@/assets/images/particles-bg.png";
import userIcon from "@/assets/icons/userIcon.png";
import { useUser } from "@/hooks/useUser";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/common/Button";

interface ForumTopic {
  topic: string;
  author: string;
  authorDate: string;
  lastUser: string;
  lastDate: string;
  comments: number;
}

export function Forum() {
  const { user } = useUser();
  const [currentView, setCurrentView] = useState<"inicio" | "topicos" | "comentarios">("inicio");
  const [selectedTopic, setSelectedTopic] = useState<ForumTopic | null>(null);
  const [reply, setReply] = useState("");

  const topics: ForumTopic[] = [
    {
      topic: "Como otimizar consultas SQL",
      author: "João",
      authorDate: "01/08/2025",
      lastUser: "Maria",
      lastDate: "03/08/2025",
      comments: 12,
    },
    {
      topic: "Problema com Tailwind e Vite",
      author: "Pedro",
      authorDate: "02/08/2025",
      lastUser: "Pedro",
      lastDate: "02/08/2025",
      comments: 5,
    },
    {
      topic: "Erro 404 em Rotas React",
      author: "Ana",
      authorDate: "03/08/2025",
      lastUser: "Lucas",
      lastDate: "04/08/2025",
      comments: 8,
    },
  ];

  return (
    <div
      className="min-h-screen flex bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="shadow-md fixed h-full z-20">
        <Sidebar user={user} />
      </div>

      <div className="flex-1 ml-40 flex flex-col">
        <header className="py-4 shadow-sm mb-6 border-b border-gray-200 flex justify-end w-full">
          <div className="w-md">
            <SearchBar />
          </div>
        </header>

        <div
          className="relative flex-1 w-full mt-4 p-0 flex flex-col overflow-y-auto"
          style={{
            backgroundColor: "#FFFFFF",
            borderTopLeftRadius: "25px",
          }}
        >
          <div
            className="sticky top-0 left-0 w-full flex items-center px-6 space-x-3 z-10"
            style={{
              height: "12%",
              backgroundColor: "#D9D9D94D",
              borderTopLeftRadius: "25px",
            }}
          >
            <ArrowUp
              className="text-black w-8 h-8"
              style={{ transform: "rotate(-90deg)" }}
            />
            <h1 className="text-[36px] font-semibold text-black">Fórum</h1>
          </div>

          <div
            className="sticky top-[12%] left-0 w-full z-10"
            style={{
              height: "8%",
              backgroundColor: "#D9D9D9B3",
            }}
          />

          {currentView === "inicio" && (
            <>
              <div
                className="sticky top-[20%] left-0 w-full flex items-center justify-start px-12 z-10"
                style={{ height: "13%", backgroundColor: "#FFFFFF" }}
              >
                <div className="grid grid-cols-[3fr_2fr_2fr_1fr] w-[85%] justify-start items-center text-3xl font-semibold text-black">
                  <span>Tópico</span>
                  <span>Autor</span>
                  <span>Última mensagem</span>
                  <span>Comentários</span>
                </div>
              </div>

              <div className="flex flex-col w-full">
                {topics.map((item, index) => (
                  <div
                    key={index}
                    className="w-full flex items-center justify-start px-6"
                    style={{
                      minHeight: "100px",
                      backgroundColor: index % 2 === 0 ? "#D9D9D980" : "#FFFFFF",
                    }}
                  >
                    <div className="grid grid-cols-[3fr_2fr_2fr_1fr] w-[85%] justify-start items-center text-black">
                      <span className="text-xl font-medium">{item.topic}</span>
                      <div className="flex items-center text-base space-x-2 pl-2">
                        <img src={userIcon} alt="autor" className="w-8 h-8" />
                        <div className="flex flex-col">
                          <span>{item.author}</span>
                          <span className="opacity-70 text-sm mt-1">{item.authorDate}</span>
                        </div>
                      </div>
                      <div className="flex items-center text-base space-x-2 pl-2">
                        <img src={userIcon} alt="última" className="w-8 h-8" />
                        <div className="flex flex-col">
                          <span>{item.lastUser}</span>
                          <span className="opacity-70 text-sm mt-1">{item.lastDate}</span>
                        </div>
                      </div>
                      <span className="text-xl font-medium pl-12">{item.comments}</span>
                    </div>

                    <Button
                      btn="btn"
                      btnType="btn-gradient"
                      font="font-mono"
                      text="text-small"
                      style={{ width: "10%", height: "45px" }}
                      type="button"
                      onClick={() => {
                        setSelectedTopic(item);
                        setCurrentView("comentarios");
                      }}
                    >
                      participar
                    </Button>
                  </div>
                ))}
              </div>
            </>
          )}

          {currentView === "comentarios" && selectedTopic && (
            <div className="flex flex-col items-start px-17 py-6 w-full">
              <h2 className="text-3xl font-bold mb-6 text-left ml-10">{selectedTopic.topic}</h2>
              <div
                className="bg-[#D9D9D966] w-[85%] min-h-[500px] rounded-md"
                style={{
                  marginTop: "16px",
                  marginLeft: "40px",
                  border: "2px solid #79797966",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  padding: "20px",
                }}
              >
                <div className="flex items-start">
                  <img src={userIcon} alt="user" className="w-12 h-12 mr-4" />
                  <div className="flex flex-col">
                    <span className="font-bold text-lg">{selectedTopic.topic}</span>
                    <span className="text-sm opacity-80 mt-1">Matheus Omar 18/07/2025, 14:25</span>
                    <p className="mt-4 text-base w-[95%]">
                      Este é um comentário de exemplo sobre o tópico selecionado para demonstrar o layout do fórum.
                    </p>
                  </div>
                </div>

                <textarea
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  placeholder="Escreva sua resposta..."
                  className="mt-8 ml-16 p-4 rounded-md w-[92%] h-[220px]"
                  style={{
                    backgroundColor: "#D9D9D999",
                    border: "2px solid #7979794D",
                    resize: "none",
                  }}
                />

                <div className="w-full flex justify-end mt-4 space-x-4">
                  <div
                    className="rounded-[50px] p-[3px] transition-all duration-300 hover:opacity-90"
                    style={{
                      background: "linear-gradient(90deg, #F27B13, #39BFA7, #1F64BF)",
                      width: "10%",
                      height: "40px",
                    }}
                  >
                    <div
                      className="rounded-[50px] w-full h-full flex items-center justify-center cursor-pointer"
                      style={{ backgroundColor: "#FFFFFF" }}
                    >
                      <p className="text-black text-sm font-mono">cancelar</p>
                    </div>
                  </div>

                  <Button
                    btn="btn"
                    btnType="btn-gradient"
                    font="font-mono"
                    text="text-small"
                    style={{ width: "10%", height: "40px" }}
                    type="button"
                  >
                    enviar resposta
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
