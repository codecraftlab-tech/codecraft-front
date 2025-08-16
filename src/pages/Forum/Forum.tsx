import { useState, useEffect } from "react";
import { SearchBar } from "@/components/common/SearchBar";
import { Sidebar } from "@/components/common/Sidebar/Sidebar";
import bgImage from "@/assets/images/particles-bg.png";
import userIcon from "@/assets/icons/userIcon.png";
import { useUser } from "@/hooks/useUser";
import { ArrowUp, ThumbsUp } from "lucide-react";
import { Button } from "@/components/common/Button";
import { useTopics } from "@/hooks/usetopics";

export interface ForumTopic {
  id: string;
  title: string;
  comment: string;
  likes: number;
  deslikes: number;
  author?: string;
  authorDate?: string;
  lastUser?: string;
  lastDate?: string;
  comments?: number;
}

export function Forum() {
  const { user } = useUser();
  const { topics, loading, error } = useTopics();
  const [enrichedTopics, setEnrichedTopics] = useState<ForumTopic[]>([]);
  const [currentView, setCurrentView] = useState<"inicio" | "participar" | "comentarios" | "respostaEnviada">("inicio");
  const [selectedTopic, setSelectedTopic] = useState<ForumTopic | null>(null);
  const [reply, setReply] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  useEffect(() => {
    const enrichTopicsData = async () => {
      if (topics.length === 0) {
        setEnrichedTopics([]);
        return;
      }

      const enriched = await Promise.all(
        topics.map(async (topic) => {
          return {
            ...topic,
            author: "Carregando...",
            authorDate: "...",
            lastUser: "Carregando...",
            lastDate: "...",
            comments: 0,
          };
        })
      );
      setEnrichedTopics(enriched);
    };

    enrichTopicsData();
  }, [topics]);

  const handleLike = (topic: ForumTopic) => {
    console.log("Lógica para enviar like para a API precisa ser implementada para o tópico:", topic.id);
  };

  return (
    <div className="min-h-screen flex bg-cover bg-center" style={{ backgroundImage: `url(${bgImage})` }}>
      <div className="shadow-md fixed h-full">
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
          style={{ backgroundColor: "#FFFFFF", borderTopLeftRadius: "25px" }}
        >
          <div
            className="sticky top-0 left-0 w-full flex items-center px-6 z-10 justify-between"
            style={{ height: "12%", backgroundColor: "#D9D9D94D", borderTopLeftRadius: "25px" }}
          >
            <div className="flex items-center space-x-3">
              <ArrowUp className="text-black w-8 h-8" style={{ transform: "rotate(-90deg)" }} />
              <h1 className="text-[36px] font-semibold text-black">Fórum</h1>
            </div>
            <Button
              btn="btn"
              btnType="btn-gradient"
              font="font-mono"
              text="text-small"
              style={{ width: "12%", height: "45px" }}
              type="button"
              onClick={() => setIsCreateOpen(true)}
            >
              Criar tópico
            </Button>
          </div>
          <div className="sticky top-[12%] left-0 w-full z-10" style={{ height: "8%", backgroundColor: "#D9D9D9B3" }} />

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
                {loading && <p className="text-center text-lg p-10">Carregando tópicos...</p>}
                {error && <p className="text-center text-lg p-10 text-red-600">{error}</p>}

                {!loading && !error && enrichedTopics.map((item, index) => (
                  <div
                    key={item.id}
                    className="w-full flex items-center justify-start px-6"
                    style={{ minHeight: "100px", backgroundColor: index % 2 === 0 ? "#D9D9D980" : "#FFFFFF" }}
                  >
                    <div className="grid grid-cols-[3fr_2fr_2fr_1fr] w-[85%] justify-start items-center text-black">
                      <span className="text-xl font-medium pr-4">{item.title}</span>
                      <div className="flex items-center text-base space-x-2 pl-2">
                        <img src={userIcon} alt="autor" className="w-8 h-8" />
                        <div className="flex flex-col">
                          <span>{item.author ?? "..."}</span>
                          <span className="opacity-70 text-sm mt-1">{item.authorDate ?? ""}</span>
                        </div>
                      </div>
                      <div className="flex items-center text-base space-x-2 pl-2">
                        <img src={userIcon} alt="última" className="w-8 h-8" />
                        <div className="flex flex-col">
                          <span>{item.lastUser ?? "..."}</span>
                          <span className="opacity-70 text-sm mt-1">{item.lastDate ?? ""}</span>
                        </div>
                      </div>
                      <span className="text-xl font-medium pl-12">{item.comments ?? 0}</span>
                    </div>

                    <div className="flex items-center space-x-4 ml-auto">
                      <div className="flex items-center cursor-pointer transition-transform duration-200 active:scale-110" onClick={() => handleLike(item)}>
                        <ThumbsUp className="w-6 h-6 text-gray-500" />
                        <span className="ml-1">{item.likes}</span>
                      </div>
                      <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-small" style={{ width: "120px", height: "45px" }} type="button" onClick={() => { setSelectedTopic(item); setCurrentView("participar"); }}>
                        participar
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {currentView === "participar" && selectedTopic && (
            <div className="flex flex-col items-start px-17 py-6 w-full">
              <h2 className="text-3xl font-bold mb-6 text-left ml-10">{selectedTopic.title}</h2>
              <div className="bg-[#D9D9D966] w-[85%] min-h-[250px] rounded-md flex flex-col justify-between" style={{ marginTop: "16px", marginLeft: "40px", border: "2px solid #79797966", padding: "20px" }}>
                <div className="flex items-start">
                  <img src={userIcon} alt="user" className="w-12 h-12 mr-4" />
                  <div className="flex flex-col">
                    <span className="font-bold text-lg">{selectedTopic.title}</span>
                    <span className="text-sm opacity-80 mt-1">{selectedTopic.author ?? "..."} {selectedTopic.authorDate ?? ""}</span>
                    <p className="mt-4 text-base w-[95%]">{selectedTopic.comment}</p>
                  </div>
                </div>
                <div className="w-full flex justify-end mt-4">
                  <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-small" style={{ width: "120px", height: "40px" }} type="button" onClick={() => setCurrentView("comentarios")}>
                    Responder
                  </Button>
                </div>
              </div>
            </div>
          )}

          {currentView === "comentarios" && selectedTopic && (
            <div className="flex flex-col items-start px-17 py-6 w-full">
              <h2 className="text-3xl font-bold mb-6 text-left ml-10">{selectedTopic.title}</h2>
              <div className="bg-[#D9D9D966] w-[85%] min-h-[250px] rounded-md flex flex-col justify-between" style={{ marginTop: "16px", marginLeft: "40px", border: "2px solid #79797966", padding: "20px" }}>
                <div className="flex items-start">
                  <img src={userIcon} alt="user" className="w-12 h-12 mr-4" />
                  <div className="flex flex-col">
                    <span className="font-bold text-lg">{selectedTopic.title}</span>
                    <span className="text-sm opacity-80 mt-1">{selectedTopic.author ?? "..."} {selectedTopic.authorDate ?? ""}</span>
                    <p className="mt-4 text-base w-[95%]">{selectedTopic.comment}</p>
                  </div>
                </div>
                <textarea value={reply} onChange={(e) => setReply(e.target.value)} placeholder="Escreva sua resposta..." className="mt-6 p-4 rounded-md w-full h-[180px]" style={{ backgroundColor: "#D9D9D999", border: "2px solid #7979794D", resize: "none" }}/>
                <div className="w-full flex justify-end mt-4 space-x-4">
                  <div className="rounded-[50px] p-[3px] transition-all duration-300 hover:opacity-90" style={{ background: "linear-gradient(90deg, #F27B13, #39BFA7, #1F64BF)", width: "10%", height: "40px" }}>
                    <div className="rounded-[50px] w-full h-full flex items-center justify-center cursor-pointer" style={{ backgroundColor: "#FFFFFF" }} onClick={() => setCurrentView("inicio")}>
                      <p className="text-black text-sm font-mono">cancelar</p>
                    </div>
                  </div>
                  <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-small" style={{ width: "10%", height: "40px" }} type="button" onClick={() => setCurrentView("respostaEnviada")}>
                    enviar resposta
                  </Button>
                </div>
              </div>
            </div>
          )}

          {currentView === "respostaEnviada" && selectedTopic && (
             <div className="flex flex-col items-start px-17 py-6 w-full">
               <h2 className="text-3xl font-bold mb-6 text-left ml-10">{selectedTopic.title}</h2>
               <div className="bg-[#D9D9D966] w-[85%] min-h-[250px] rounded-md flex flex-col justify-between" style={{ marginTop: "16px", marginLeft: "40px", border: "2px solid #79797966", padding: "20px" }}>
                 <div className="flex items-start">
                   <img src={userIcon} alt="user" className="w-12 h-12 mr-4" />
                   <div className="flex flex-col">
                     <span className="font-bold text-lg">{selectedTopic.title}</span>
                     <span className="text-sm opacity-80 mt-1">{selectedTopic.author ?? "..."} {selectedTopic.authorDate ?? ""}</span>
                     <p className="mt-4 text-base w-[95%]">{selectedTopic.comment}</p>
                   </div>
                 </div>
                 <div className="w-full flex justify-end mt-4">
                   <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-small" style={{ width: "120px", height: "40px" }} type="button" onClick={() => setCurrentView("comentarios")}>
                     Responder
                   </Button>
                 </div>
               </div>
               <div className="bg-[#D9D9D966] w-[85%] min-h-[250px] rounded-md ml-[80px] overflow-y-auto" style={{ marginTop: "12px", border: "2px solid #79797966", padding: "16px", maxHeight: "400px" }}>
                 <div className="flex items-start">
                   <img src={userIcon} alt="user" className="w-10 h-10 mr-4" />
                   <div className="flex flex-col">
                     <span className="font-bold text-lg">RE: {selectedTopic.title}</span>
                     <span className="text-sm opacity-80 mt-1">Você 14/08/2025, 23:30</span>
                     <p className="mt-3 text-base w-[95%]">Esta é a resposta enviada para o tópico, exibida como continuação da discussão.</p>
                   </div>
                 </div>
               </div>
             </div>
          )}

          {isCreateOpen && (
            <div className="fixed inset-0 flex items-center justify-center z-50" onClick={() => setIsCreateOpen(false)}>
              <div className="absolute inset-0 bg-transparent backdrop-blur-sm" onClick={() => setIsCreateOpen(false)}></div>
              <div className="relative bg-white rounded-lg shadow-lg p-6 z-10 flex flex-col" style={{ width: "25%", height: "75%", animation: "scaleIn 0.25s ease-out" }} onClick={(e) => e.stopPropagation()}>
                <button className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl" onClick={() => setIsCreateOpen(false)}>&times;</button>
                <h2 className="text-2xl font-semibold mb-4 text-center">Criar Tópico</h2>
                <div className="flex-1 overflow-auto flex flex-col space-y-4">
                  <div className="flex flex-col">
                    <label className="mb-1 font-semibold">Título</label>
                    <input type="text" placeholder="Título do tópico" className="w-full p-2 border border-black rounded-[16px]" />
                  </div>
                  <div className="flex flex-col">
                    <label className="mb-1 font-semibold">Descrição</label>
                    <input type="text" placeholder="Descrição" className="w-full p-2 border border-black rounded-[16px]" />
                  </div>
                  <div className="flex flex-col">
                    <label className="mb-1 font-semibold">Primeira mensagem</label>
                    <textarea placeholder="Primeira mensagem..." className="w-full p-2 h-56 border border-black rounded-[16px] resize-none" />
                  </div>
                </div>
                <div className="mt-4 flex justify-center">
                  <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-small" style={{ width: "40%", height: "45px" }} type="button" onClick={() => setIsCreateOpen(false)}>
                    Criar Tópico
                  </Button>
                </div>
              </div>
              <style>{`@keyframes scaleIn { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }`}</style>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
