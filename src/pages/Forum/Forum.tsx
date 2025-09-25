import { useState, useEffect } from "react";
import { SearchBar } from "@/components/common/SearchBar";
import { Sidebar } from "@/components/common/Sidebar/Sidebar";
import bgImage from "@/assets/images/particles-bg.png";
import userIcon from "@/assets/icons/userIcon.png";
import { ArrowUp, ThumbsUp } from "lucide-react";
import { Button } from "@/components/common/Button";
import { useCourses } from "@/hooks/useCourses";
import { useUser } from "@/hooks/useUser";
import { useComment } from "@/hooks/useComment";
import { useTopics } from "@/hooks/usetopics";

export interface ForumTopic {
  id: string;
  userId: string;
  courseId: string;
  title: string;
  comment: string;
  likes: number;
  deslikes: number;
  publishDate: string;
  author?: string;
  authorImage?: string;
  authorDate?: string;
  lastUser?: string;
  lastUserImage?: string;
  lastDate?: string;
  comments?: number;
  likedByUser?: boolean;
}

export function Forum() {
  const { user } = useUser();
  const { courses, loading: coursesLoading } = useCourses();
  const [targetCourseId, setTargetCourseId] = useState<string | undefined>();
  const [courseName, setCourseName] = useState<string>("...");

  const { topics, loading: topicsLoading, error, createTopic, toggleLike } = useTopics(targetCourseId);

  const [currentView, setCurrentView] = useState<"inicio" | "participar" | "comentarios">("inicio");
  const [selectedTopic, setSelectedTopic] = useState<ForumTopic | null>(null);
  const [reply, setReply] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const [newTopicTitle, setNewTopicTitle] = useState("");
  const [newTopicComment, setNewTopicComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmittingReply, setIsSubmittingReply] = useState(false);

  const { comments, loading: commentsLoading, error: commentsError, createComment } = useComment(selectedTopic?.id);

  useEffect(() => {
    console.log("1. DADOS DO USUÁRIO (useUser):", user);
  }, [user]);

  useEffect(() => {
    if (courses.length > 0) {
      const specificCourseId = "550e8400-e29b-41d4-a716-446655440101";
      const foundCourse = courses.find((course) => course.id === specificCourseId);
      if (foundCourse) {
        setTargetCourseId(foundCourse.id);
        setCourseName(foundCourse.title);
      } else {
        console.warn("ATENÇÃO: O curso com o ID especificado não foi encontrado.");
        setCourseName("Curso não encontrado");
      }
    }
  }, [courses]);

  const handleLike = async (topicId: string) => {
    if (toggleLike) {
      await toggleLike(topicId);
    } else {
      console.error("A função toggleLike não foi fornecida pelo hook useTopics.");
      alert("A funcionalidade de curtir não está disponível no momento.");
    }
  };

  const handleBack = () => {
    switch (currentView) {
      case "comentarios":
        setCurrentView("participar");
        break;
      case "participar":
        setCurrentView("inicio");
        setSelectedTopic(null);
        break;
      default:
        break;
    }
  };

  const handleCreateTopic = async () => {
    if (!newTopicTitle || !newTopicComment || !targetCourseId) {
      alert("Por favor, preencha o título e a mensagem.");
      return;
    }
    setIsSubmitting(true);
    try {
      await createTopic(
        {
          title: newTopicTitle,
          comment: newTopicComment,
          courseId: targetCourseId,
        },
        user
      );
      setNewTopicTitle("");
      setNewTopicComment("");
      setIsCreateOpen(false);
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSendReply = async () => {
    if (!reply.trim()) {
      alert("Por favor, escreva uma resposta.");
      return;
    }
    setIsSubmittingReply(true);
    try {
      await createComment(reply);
      setReply("");
      setCurrentView("participar");
    } catch (err: any) {
      alert(err.message || "Não foi possível enviar sua resposta.");
    } finally {
      setIsSubmittingReply(false);
    }
  };

  const isLoading = coursesLoading || topicsLoading;

  return (
    <div className="min-h-screen flex bg-cover bg-center" style={{ backgroundImage: `url(${bgImage})` }}>
      <div className="shadow-md fixed h-full">
        <Sidebar />
      </div>

      <div className="flex-1 ml-40 flex flex-col">
        <header className="py-4 shadow-sm mb-6 border-b border-gray-200 flex justify-end w-full">
          <div className="w-md">
            <SearchBar />
          </div>
        </header>

        <div className="relative flex-1 w-full mt-4 p-0 flex flex-col" style={{ backgroundColor: "#FFFFFF", borderTopLeftRadius: "25px" }}>
          <svg width="0" height="0" style={{ position: "absolute" }}>
            <defs>
              <linearGradient id="like-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: "#F27B13" }} />
                <stop offset="100%" style={{ stopColor: "#F8B174" }} />
              </linearGradient>
            </defs>
          </svg>

          <div className="sticky top-0 left-0 w-full flex items-center px-6 z-10 justify-between" style={{ height: "12%", backgroundColor: "#D9D9D94D", borderTopLeftRadius: "25px" }}>
            <div className="flex items-center space-x-3">
              {currentView !== "inicio" && (
                <button onClick={handleBack} title="Voltar">
                  <ArrowUp className="text-black w-8 h-8 transition-transform hover:scale-110" style={{ transform: "rotate(-90deg)" }} />
                </button>
              )}
              <h1 className="text-[36px] font-semibold text-black">Fórum</h1>
            </div>
            <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-small" style={{ width: "12%", height: "45px" }} type="button" onClick={() => setIsCreateOpen(true)}>
              Criar tópico
            </Button>
          </div>

          <div className="sticky top-[12%] left-0 w-full z-10 flex items-center px-8" style={{ height: "8%", backgroundColor: "#D9D9D9B3" }}>
            <h2 className="text-2xl font-semibold text-gray-700">Fórum ({courseName})</h2>
          </div>

          {currentView === "inicio" && (
            <>
              <div
                className="sticky top-[20%] left-0 w-full flex items-center justify-start px-12 z-10"
                style={{ height: "13%", backgroundColor: "#FFFFFF" }}
              >
                <div className="grid grid-cols-[3fr_2fr_2fr_1fr] w-[85%] justify-start items-center text-3xl font-semibold text-black">
                  <span>Curso</span>
                  <span>Tópicos Ativos</span>
                  <span>Última Atividade</span>
                  <span>Participantes</span>
                </div>
              </div>

              <div className="flex-1 flex flex-col w-full overflow-y-auto">
                {isLoading && <p className="text-center text-lg p-10">Carregando dados...</p>}
                {error && <p className="text-center text-lg p-10 text-red-600">{error}</p>}
<<<<<<< HEAD
                
                {/* MOCKADOS */}
                {[
                  {
                    id: "1",
                    courseName: "Lógica de Programação",
                    activeTopics: 12,
                    lastUser: "Ana Silva",
                    lastUserImage: userIcon,
                    lastDate: "17/09/2025 14:20",
                    participants: 34,
                  },
                  {
                    id: "2",
                    courseName: "Estruturas de Dados",
                    activeTopics: 8,
                    lastUser: "Carlos Souza",
                    lastUserImage: userIcon,
                    lastDate: "17/09/2025 09:55",
                    participants: 27,
                  },
                ].map((item, index) => (
                  <div
                    key={item.id}
                    className="w-full flex items-center justify-start px-6"
                    style={{
                      minHeight: "100px",
                      backgroundColor: index % 2 === 0 ? "#D9D9D980" : "#FFFFFF",
                    }}
                  >
                    <div className="grid grid-cols-[3fr_2fr_2fr_1fr] w-[85%] justify-start items-center text-black">
                      {/* Curso */}
                      <span className="text-xl font-medium pr-4">{item.courseName}</span>

                      {/* Tópicos Ativos */}
                      <span className="text-xl font-medium pl-4">{item.activeTopics}</span>

                      {/* Última Atividade */}
                      <div className="flex items-center text-base space-x-2 pl-2">
                        <img
                          src={item.lastUserImage || userIcon}
                          alt="última atividade"
                          className="w-8 h-8 rounded-full object-cover"
                        />
                        <div className="flex flex-col">
                          <span>{item.lastUser}</span>
                          <span className="opacity-70 text-sm mt-1">{item.lastDate}</span>
=======
                {!isLoading &&
                  !error &&
                  topics.map((item, index) => (
                    <div key={item.id} className="w-full flex items-center justify-start px-6" style={{ minHeight: "100px", backgroundColor: index % 2 === 0 ? "#D9D9D980" : "#FFFFFF" }}>
                      <div className="grid grid-cols-[3fr_2fr_2fr_1fr] w-[85%] justify-start items-center text-black">
                        <span className="text-xl font-medium pr-4">{item.title}</span>
                        <div className="flex items-center text-base space-x-2 pl-2">
                          <img src={item.authorImage || userIcon} alt="autor" className="w-8 h-8 rounded-full object-cover" />
                          <div className="flex flex-col">
                            <span>{item.author || "Usuário"}</span>
                            <span className="opacity-70 text-sm mt-1">{item.authorDate}</span>
                          </div>
                        </div>
                        <div className="flex items-center text-base space-x-2 pl-2">
                          <img src={item.lastUserImage || userIcon} alt="autor da última mensagem" className="w-8 h-8 rounded-full object-cover" />
                          <div className="flex flex-col">
                            <span>{item.lastUser || "Usuário"}</span>
                            <span className="opacity-70 text-sm mt-1">{item.lastDate}</span>
                          </div>
>>>>>>> 99da55117447d2643c0851c599a27b06ae152c29
                        </div>
                        <span className="text-xl font-medium pl-12">{item.comments}</span>
                      </div>
<<<<<<< HEAD

                      {/* Participantes */}
                      <span className="text-xl font-medium pl-12">{item.participants}</span>
                    </div>
                    <div className="flex items-center space-x-4 ml-auto">
                      <Button
                        btn="btn"
                        btnType="btn-gradient"
                        font="font-mono"
                        text="text-small"
                        style={{ width: "120px", height: "45px" }}
                        type="button"
                        onClick={() => {
                          console.log("Entrar no curso:", item.courseName);
                        }}
                      >
                        entrar
                      </Button>
=======
                      <div className="flex items-center space-x-4 ml-auto">
                        <div className="flex items-center cursor-pointer transition-transform duration-200 active:scale-110" onClick={() => handleLike(item.id)}>
                          <ThumbsUp
                            className={`w-6 h-6 ${!item.likedByUser ? "text-gray-500" : ""}`}
                            style={{
                              fill: item.likedByUser ? "url(#like-gradient)" : "none",
                              stroke: item.likedByUser ? "url(#like-gradient)" : "currentColor",
                            }}
                          />
                          <span className="ml-1 text-black">{item.likes}</span>
                        </div>
                        <Button
                          btn="btn"
                          btnType="btn-gradient"
                          font="font-mono"
                          text="text-small"
                          style={{ width: "120px", height: "45px" }}
                          type="button"
                          onClick={() => {
                            setSelectedTopic(item);
                            setCurrentView("participar");
                          }}
                        >
                          participar
                        </Button>
                      </div>
>>>>>>> 99da55117447d2643c0851c599a27b06ae152c29
                    </div>
                  ))}
              </div>
            </>
          )}

          {currentView === "participar" && selectedTopic && (
            <div className="flex-1 flex-col items-start px-17 py-6 w-full overflow-y-auto">
              <div className="bg-[#D9D9D966] w-[85%] min-h-[250px] rounded-md flex flex-col justify-between" style={{ marginTop: "16px", marginLeft: "40px", border: "2px solid #79797966", padding: "20px" }}>
                <div className="flex items-start">
                  <img src={selectedTopic.authorImage || userIcon} alt="user" className="w-12 h-12 rounded-full object-cover mr-4" />
                  <div className="flex flex-col">
                    <span className="font-bold text-lg">{selectedTopic.title}</span>
                    <span className="text-sm opacity-80 mt-1">
                      {selectedTopic.author} {selectedTopic.authorDate}
                    </span>
                    <p className="mt-4 text-base w-[95%]">{selectedTopic.comment}</p>
                  </div>
                </div>
                <div className="w-full flex justify-end mt-4">
                  <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-small" style={{ width: "120px", height: "40px" }} type="button" onClick={() => setCurrentView("comentarios")}>
                    Responder
                  </Button>
                </div>
              </div>

              <div className="w-[85%] mt-6" style={{ marginLeft: "80px" }}>
                {commentsLoading && <p className="text-center p-4">Carregando comentários...</p>}
                {commentsError && <p className="text-center text-red-600 p-4">{commentsError}</p>}
                {!commentsLoading &&
                  comments.map((comment) => (
                    <div key={comment.id} className="bg-[#D9D9D966] w-full h-48 rounded-md p-4 mb-4" style={{ border: "2px solid #79797966" }}>
                      <div className="flex items-start">
                        <img src={comment.authorImage || userIcon} alt="Foto do autor do comentário" className="w-10 h-10 rounded-full object-cover mr-4" />
                        <div className="flex flex-col w-full">
                          <span className="font-bold text-lg">RE: {selectedTopic.title}</span>
                          <span className="text-sm opacity-80 mt-1">
                            {comment.authorName} - {new Date(comment.publishDate).toLocaleString("pt-BR")}
                          </span>
                          <p className="mt-3 text-base w-[95%] overflow-y-auto">{comment.content}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                {!commentsLoading && comments.length === 0 && <p className="text-center text-gray-500 p-4">Nenhum comentário ainda. Seja o primeiro a responder!</p>}
              </div>
            </div>
          )}

          {currentView === "comentarios" && selectedTopic && (
            <div className="flex flex-col items-start px-17 py-6 w-full">
              <div className="bg-[#D9D9D966] w-[85%] min-h-[250px] rounded-md flex flex-col justify-between" style={{ marginTop: "16px", marginLeft: "40px", border: "2px solid #79797966", padding: "20px" }}>
                <div className="flex items-start">
                  <img src={selectedTopic.authorImage || userIcon} alt="user" className="w-12 h-12 rounded-full object-cover mr-4" />
                  <div className="flex flex-col">
                    <span className="font-bold text-lg">{selectedTopic.title}</span>
                    <span className="text-sm opacity-80 mt-1">
                      {selectedTopic.author} {selectedTopic.authorDate}
                    </span>
                    <p className="mt-4 text-base w-[95%]">{selectedTopic.comment}</p>
                  </div>
                </div>
              </div>

              <div className="w-[85%] mt-3 px-4" style={{ marginLeft: "80px" }}>
                <textarea value={reply} onChange={(e) => setReply(e.target.value)} placeholder="Escreva sua resposta..." className="w-full p-4 rounded-md h-48" style={{ backgroundColor: "#D9D9D999", border: "2px solid #7979794D", resize: "none" }} />
                <div className="w-full flex justify-end mt-4 space-x-4">
                  <div className="rounded-[50px] p-[3px] transition-all duration-300 hover:opacity-90" style={{ background: "linear-gradient(90deg, #F27B13, #39BFA7, #1F64BF)", width: "120px", height: "40px" }}>
                    <div className="rounded-[50px] w-full h-full flex items-center justify-center cursor-pointer" style={{ backgroundColor: "#FFFFFF" }} onClick={() => setCurrentView("participar")}>
                      <p className="text-black text-sm font-mono">cancelar</p>
                    </div>
                  </div>
                  <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-small" style={{ width: "150px", height: "40px" }} type="button" onClick={handleSendReply} disabled={isSubmittingReply}>
                    {isSubmittingReply ? "Enviando..." : "enviar resposta"}
                  </Button>
                </div>
              </div>
            </div>
          )}

          {isCreateOpen && (
<<<<<<< HEAD
             <div className="fixed inset-0 flex items-center justify-center z-50" onClick={() => setIsCreateOpen(false)}>
               <div className="absolute inset-0 bg-transparent backdrop-blur-sm" onClick={() => setIsCreateOpen(false)}></div>
               <div className="relative bg-white rounded-lg shadow-lg p-6 z-10 flex flex-col" style={{ width: "30%", minHeight: "500px", animation: "scaleIn 0.25s ease-out" }} onClick={(e) => e.stopPropagation()}>
                 <button className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl" onClick={() => setIsCreateOpen(false)}>&times;</button>
                 <h2 className="text-2xl font-semibold mb-4 text-center">Criar Tópico</h2>
                 <div className="flex-1 overflow-auto flex flex-col space-y-4">
                   <div className="flex flex-col">
                     <label className="mb-1 font-semibold">Título</label>
                     <input 
                       type="text" 
                       placeholder="Título do tópico" 
                       className="w-full p-2 border border-black rounded-[16px]" 
                       value={newTopicTitle}
                       onChange={(e) => setNewTopicTitle(e.target.value)}
                     />
                   </div>
                   <div className="flex flex-col">
                     <label className="mb-1 font-semibold">Primeira mensagem</label>
                     <textarea 
                       placeholder="Comece a discussão..." 
                       className="w-full p-2 border border-black rounded-[16px]" 
                       style={{ minHeight: "150px", resize: "none" }}
                       value={newTopicComment}
                       onChange={(e) => setNewTopicComment(e.target.value)}
                     />
                   </div>
                 </div>
                 <div className="mt-6 flex justify-end space-x-3">
                   <div className="rounded-[50px] p-[3px] transition-all duration-300 hover:opacity-90" style={{ background: "linear-gradient(90deg, #F27B13, #39BFA7, #1F64BF)", width: "120px", height: "40px" }}>
                     <div className="rounded-[50px] w-full h-full flex items-center justify-center cursor-pointer" style={{ backgroundColor: "#FFFFFF" }} onClick={() => setIsCreateOpen(false)}>
                       <p className="text-black text-sm font-mono">cancelar</p>
                     </div>
                   </div>
                   <Button 
                     btn="btn" 
                     btnType="btn-gradient" 
                     font="font-mono" 
                     text="text-small" 
                     style={{ width: "120px", height: "40px" }} 
                     type="button"
                     onClick={handleCreateTopic}
                     disabled={isSubmitting}
                   >
                     {isSubmitting ? "Criando..." : "criar"}
                   </Button>
                 </div>
               </div>
             </div>
           )}
=======
            <div className="fixed inset-0 flex items-center justify-center z-50" onClick={() => setIsCreateOpen(false)}>
              <div className="absolute inset-0 bg-transparent backdrop-blur-sm" onClick={() => setIsCreateOpen(false)}></div>
              <div className="relative bg-white rounded-lg shadow-lg p-6 z-10 flex flex-col" style={{ width: "30%", minHeight: "500px", animation: "scaleIn 0.25s ease-out" }} onClick={(e) => e.stopPropagation()}>
                <button className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl" onClick={() => setIsCreateOpen(false)}>
                  &times;
                </button>
                <h2 className="text-2xl font-semibold mb-4 text-center">Criar Tópico</h2>
                <div className="flex-1 overflow-auto flex flex-col space-y-4">
                  <div className="flex flex-col">
                    <label className="mb-1 font-semibold">Título</label>
                    <input type="text" placeholder="Título do tópico" className="w-full p-2 border border-black rounded-[16px]" value={newTopicTitle} onChange={(e) => setNewTopicTitle(e.target.value)} />
                  </div>
                  <div className="flex flex-col">
                    <label className="mb-1 font-semibold">Primeira mensagem</label>
                    <textarea placeholder="Comece a discussão..." className="w-full p-2 h-56 border border-black rounded-[16px] resize-none" value={newTopicComment} onChange={(e) => setNewTopicComment(e.target.value)} />
                  </div>
                </div>
                <div className="mt-4 flex justify-center">
                  <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-small" style={{ width: "40%", height: "45px" }} type="button" onClick={handleCreateTopic} disabled={isSubmitting}>
                    {isSubmitting ? "Enviando..." : "Criar Tópico"}
                  </Button>
                </div>
              </div>
              <style>{`@keyframes scaleIn { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }`}</style>
            </div>
          )}
>>>>>>> 99da55117447d2643c0851c599a27b06ae152c29
        </div>
      </div>
    </div>
  );
}
