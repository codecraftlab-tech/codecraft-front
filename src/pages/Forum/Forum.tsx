import { useState } from "react";
import { Link } from "react-router-dom";
import { SearchBar } from "@/components/common/SearchBar";
import { Sidebar } from "@/components/common/Sidebar/Sidebar";
import bgImage from "@/assets/images/particles-bg.png";
import userIcon from "@/assets/icons/userIcon.png";
import { ArrowUp, ThumbsUp } from "lucide-react";
import { Button } from "@/components/common/Button";
import { useUser } from "@/hooks/useUser";
import { useTopics, ForumTopic } from "@/hooks/useTopics";
import { useComment } from "@/hooks/useComment";
import { useEnrolledForums, EnrolledForum } from "@/hooks/useEnrolledForums";

export interface ForumInfo { id: string; title: string; topicCount: number; lastActivity?: string; participantCount: number; }
interface ForumItemProps { forum: EnrolledForum; index: number; handleEnterForum: (forum: EnrolledForum) => void; userIcon: string; }
interface TopicItemProps {
  item: ForumTopic; index: number; handleLike: (topicId: string) => Promise<void>;
  setSelectedTopic: (topic: ForumTopic | null) => void;
  setCurrentView: (view: "listarForuns" | "listarTopicos" | "participar" | "comentarios") => void;
  userIcon: string;
}

const ForumItem = ({ forum, index, handleEnterForum, userIcon }: ForumItemProps) => (
  <div key={forum.courseId} className="w-full flex items-center justify-start px-6"
    style={{ minHeight: "100px", backgroundColor: index % 2 === 0 ? "#D9D9D980" : "#FFFFFF", marginBottom: "8px" }}>
    <div className="grid grid-cols-[3fr_2fr_2fr_1fr] w-[85%] justify-start items-center text-black">
      <span className="text-xl font-medium pr-4">{forum.courseName}</span>
      <span>{forum.activityTopicsQuantity}</span>
      <div className="flex items-center text-base space-x-2 pl-2">
        <img src={forum.lastActivityUserPhoto || userIcon} alt="Usuário" className="w-8 h-8 rounded-full object-cover" />
        <div className="flex flex-col">
          <span>{forum.lastActivityUserName || ""}</span>
          <span className="opacity-70 text-sm mt-1">{forum.lastActivityDate ? new Date(forum.lastActivityDate).toLocaleDateString("pt-BR") : ""}</span>
        </div>
      </div>
      <span>{forum.participantCount || ""}</span>
    </div>
    <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-small" style={{ width: "120px", height: "45px" }} type="button" onClick={() => handleEnterForum(forum)}>Entrar</Button>
  </div>
);

const TopicItem = ({ item, index, handleLike, setSelectedTopic, setCurrentView, userIcon }: TopicItemProps) => (
  <div key={item.id} className="w-full flex items-center justify-start px-6"
    style={{ minHeight: "100px", backgroundColor: index % 2 === 0 ? "#D9D9D980" : "#FFFFFF", marginBottom: "6px" }}>
    <div className="grid grid-cols-[3fr_2fr_2fr_1fr] w-[85%] justify-start items-center text-black">
      <span className="text-xl font-medium pr-4">{item.title}</span>
      <div className="flex items-center text-base space-x-2 pl-2">
        <img src={item.authorImage || userIcon} alt="autor" className="w-8 h-8 rounded-full object-cover" />
        <div className="flex flex-col">
          <span>{item.author || ""}</span>
          <span className="opacity-70 text-sm mt-1">{item.authorDate}</span>
        </div>
      </div>
      <div className="flex items-center text-base space-x-2 pl-2">
        <img src={item.lastUserImage || userIcon} alt="última mensagem" className="w-8 h-8 rounded-full object-cover" />
        <div className="flex flex-col">
          <span>{item.lastUser || ""}</span>
          <span className="opacity-70 text-sm mt-1">{item.lastDate}</span>
        </div>
      </div>
      <span className="text-xl font-medium pl-12">{item.comments}</span>
    </div>
    <div className="flex items-center space-x-4 ml-auto">
      <div className="flex items-center cursor-pointer transition-transform duration-200 active:scale-110" onClick={() => handleLike(item.id)}>
        <ThumbsUp className={`w-6 h-6 ${!item.likedByUser ? "text-gray-500" : ""}`}
          style={{ fill: item.likedByUser ? "url(#like-gradient)" : "none", stroke: item.likedByUser ? "url(#like-gradient)" : "currentColor" }}
        />
        <span className="ml-1 text-black">{item.likes}</span>
      </div>
      <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-small" style={{ width: "120px", height: "45px" }} type="button"
        onClick={() => { setSelectedTopic(item); setCurrentView("participar"); }}>Participar</Button>
    </div>
  </div>
);

export function Forum() {
  const { user } = useUser();
  const [targetCourseId, setTargetCourseId] = useState<string | undefined>();
  const [courseName, setCourseName] = useState<string>("...");
  const { forums: enrolledForums, loading: loadingForums, error: errorForums } = useEnrolledForums();
  const { topics, loading: topicsLoading, error, createTopic, toggleLike } = useTopics(targetCourseId);
  const [currentView, setCurrentView] = useState<"listarForuns" | "listarTopicos" | "participar" | "comentarios">("listarForuns");
  const [selectedForum, setSelectedForum] = useState<ForumInfo | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<ForumTopic | null>(null);
  const [reply, setReply] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [newTopicTitle, setNewTopicTitle] = useState("");
  const [newTopicComment, setNewTopicComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmittingReply, setIsSubmittingReply] = useState(false);
  const { comments, loading: commentsLoading, error: commentsError, createComment } = useComment(selectedTopic?.id);

  const handleEnterForum = (forum: EnrolledForum) => {
    setSelectedForum({
      id: forum.courseId, title: forum.courseName, topicCount: forum.activityTopicsQuantity,
      lastActivity: forum.lastActivityDate, participantCount: forum.participantCount || 0
    });
    setTargetCourseId(forum.courseId); setCourseName(forum.courseName);
    setCurrentView("listarTopicos");
  };

  const handleBack = () => {
    if (currentView === "comentarios") setCurrentView("participar");
    else if (currentView === "participar") { setCurrentView("listarTopicos"); setSelectedTopic(null); }
    else if (currentView === "listarTopicos") { setCurrentView("listarForuns"); setSelectedForum(null); }
  };

  const handleCreateTopic = async () => {
    if (!newTopicTitle || !newTopicComment || !targetCourseId) return alert("Por favor, preencha o título e a mensagem.");
    setIsSubmitting(true);
    try {
      await createTopic({ title: newTopicTitle, comment: newTopicComment, courseId: targetCourseId }, user);
      setNewTopicTitle(""); setNewTopicComment(""); setIsCreateOpen(false);
    } catch (err: any) { alert(err.message); } finally { setIsSubmitting(false); }
  };

  const handleSendReply = async () => {
    if (!reply.trim()) return alert("Por favor, escreva uma resposta.");
    setIsSubmittingReply(true);
    try {
      await createComment(reply); setReply(""); setCurrentView("participar");
    } catch (err: any) { alert(err.message || "Não foi possível enviar sua resposta."); } finally { setIsSubmittingReply(false); }
  };

  const handleLike = async (topicId: string) => {
    if (toggleLike) await toggleLike(topicId);
    else alert("A funcionalidade de curtir não está disponível no momento.");
  };

  const isLoading = topicsLoading || loadingForums;
  const headerHeight = 96;
  const subHeaderHeight = 56;
  const totalHeader = headerHeight + subHeaderHeight;

  return (
    <div className="min-h-screen flex bg-cover bg-center" style={{ backgroundImage: `url(${bgImage})` }}>
      <div className="shadow-md fixed h-full z-50"><Sidebar /></div>
      <div className="flex-1 ml-40 flex flex-col">
        <header className="py-4 shadow-sm mb-6 border-b border-gray-200 flex justify-end w-full"><div className="w-md"><SearchBar /></div></header>
        <div className="relative flex-1 w-full mt-4 p-0 flex flex-col" style={{ backgroundColor: "#FFFFFF", borderTopLeftRadius: "25px" }}>
          <svg width="0" height="0" style={{ position: "absolute" }}>
            <defs>
              <linearGradient id="like-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: "#F27B13" }} /><stop offset="100%" style={{ stopColor: "#F8B174" }} />
              </linearGradient>
            </defs>
          </svg>
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: `${headerHeight}px`,
              backgroundColor: "#D9D9D94D",
              borderTopLeftRadius: "25px",
              display: "flex",
              alignItems: "center",
              paddingLeft: "24px",
              paddingRight: "24px",
              justifyContent: "space-between",
              zIndex: 30
            }}
          >
            <div className="flex items-center space-x-3">
              {currentView !== "listarForuns" && (<button onClick={handleBack} title="Voltar"><ArrowUp className="text-black w-8 h-8 transition-transform hover:scale-110" style={{ transform: "rotate(-90deg)" }} /></button>)}
              <h1 className="text-[36px] font-semibold text-black">Fóruns</h1>
            </div>
            {currentView === "listarTopicos" && (<Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-small" style={{ width: "12%", height: "45px" }} type="button" onClick={() => setIsCreateOpen(true)}>Criar tópico</Button>)}
          </div>
          <div
            style={{
              position: "absolute",
              top: `${headerHeight}px`,
              left: 0,
              width: "100%",
              height: `${subHeaderHeight}px`,
              backgroundColor: "#D9D9D9B3",
              display: "flex",
              alignItems: "center",
              paddingLeft: "32px",
              zIndex: 25
            }}
          >
            {currentView === "listarForuns" ? <div className="h-full w-full" /> : selectedForum && (
              <h2 className="text-2xl font-semibold text-gray-700">
                {currentView === "listarTopicos"
                  ? `Fórum-${courseName}`
                  : selectedTopic?.title}
              </h2>
            )}
          </div>
          <div className="flex-1 flex flex-col w-full overflow-y-auto" style={{ paddingTop: `${totalHeader}px` }}>
            {currentView === "listarForuns" && (
              <>
                <div className="grid grid-cols-[3fr_2fr_2fr_1fr] w-[85%] justify-start items-center text-3xl font-semibold text-black px-12 py-4">
                  <span>Curso</span><span>Tópicos Ativos</span><span>Última Atividade</span><span>Participantes</span>
                </div>
                {loadingForums && <p className="text-center text-lg p-10">Carregando fóruns...</p>}
                {errorForums && <p className="text-center text-lg p-10 text-red-600">{errorForums}</p>}
                {!loadingForums && !errorForums && enrolledForums.length === 0 && (
                  <div className="w-full flex items-center justify-start px-6" style={{ minHeight: "100px", backgroundColor: "#F5F5F5", marginBottom: "8px" }}>
                    <div className="grid grid-cols-[5fr_2fr_2fr_1fr] w-[85%] justify-start items-center text-black">
                      <span className="text-2xl font-bold font-mono pr-4">Você não está matriculado em nenhum fórum</span><span></span><span></span><span></span>
                    </div>
                    <Link to="/courses"><Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-small" style={{ width: "150px", height: "45px" }} type="button">Matricule-se</Button></Link>
                  </div>
                )}
                {!loadingForums && !errorForums && enrolledForums.length > 0 &&
                  enrolledForums.map((forum: EnrolledForum, index) => (
                    <ForumItem key={forum.courseId} forum={forum} index={index} handleEnterForum={handleEnterForum} userIcon={userIcon} />
                  ))}
              </>
            )}

            {currentView === "listarTopicos" && (
              <>
                <div className="grid grid-cols-[3fr_2fr_2fr_1fr] w-[85%] justify-start items-center text-3xl font-semibold text-black px-12 py-4">
                  <span>Tópicos</span><span>Autor</span><span>Última Mensagem</span><span>Comentários</span>
                </div>
                {isLoading && <p className="text-center text-lg p-10">Carregando dados...</p>}
                {error && <p className="text-center text-lg p-10 text-red-600">{error}</p>}
                {!isLoading && !error && topics.map((item, index) => (
                  <TopicItem key={item.id} item={item} index={index} handleLike={handleLike} setSelectedTopic={setSelectedTopic} setCurrentView={setCurrentView} userIcon={userIcon} />
                ))}
              </>
            )}

            {currentView === "participar" && selectedTopic && (
              <div className="flex-1 flex-col items-start px-17 py-6 w-full overflow-y-auto">
                <div className="bg-[#D9D9D966] w-[85%] min-h-[250px] rounded-md flex flex-col justify-between"
                  style={{ marginTop: "16px", marginLeft: "40px", border: "2px solid #79797966", padding: "20px" }}>
                  <div className="flex items-start">
                    <img src={selectedTopic.authorImage || userIcon} alt="user" className="w-12 h-12 rounded-full object-cover mr-4" />
                    <div className="flex flex-col">
                      <span className="font-bold text-lg">{selectedTopic.title}</span>
                      <span className="text-sm opacity-80 mt-1">{selectedTopic.author} {selectedTopic.authorDate}</span>
                      <p className="mt-4 text-base w-[95%]">{selectedTopic.comment}</p>
                    </div>
                  </div>
                  <div className="w-full flex justify-end mt-4">
                    <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-small" style={{ width: "120px", height: "40px" }} type="button" onClick={() => setCurrentView("comentarios")}>Responder</Button>
                  </div>
                </div>
                <div className="w-[85%] mt-6" style={{ marginLeft: "80px" }}>
                  {commentsLoading && <p className="text-center p-4">Carregando comentários...</p>}
                  {commentsError && <p className="text-center text-red-600 p-4">{commentsError}</p>}
                  {!commentsLoading && comments.map((comment) => (
                    <div key={comment.id} className="bg-[#D9D9D966] w-full h-48 rounded-md p-4 mb-4" style={{ border: "2px solid #79797966" }}>
                      <div className="flex items-start">
                        <img src={comment.authorImage || userIcon} alt="Foto do autor do comentário" className="w-10 h-10 rounded-full object-cover mr-4" />
                        <div className="flex flex-col w-full">
                          <span className="font-bold text-lg">RE: {selectedTopic.title}</span>
                          <span className="text-sm opacity-80 mt-1">{comment.authorName} - {new Date(comment.publishDate).toLocaleString("pt-BR")}</span>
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
                <div className="bg-[#D9D9D966] w-[85%] min-h-[250px] rounded-md flex flex-col justify-between"
                  style={{ marginTop: "16px", marginLeft: "40px", border: "2px solid #79797966", padding: "20px" }}>
                  <div className="flex items-start">
                    <img src={selectedTopic.authorImage || userIcon} alt="user" className="w-12 h-12 rounded-full object-cover mr-4" />
                    <div className="flex flex-col">
                      <span className="font-bold text-lg">{selectedTopic.title}</span>
                      <span className="text-sm opacity-80 mt-1">{selectedTopic.author} {selectedTopic.authorDate}</span>
                      <p className="mt-4 text-base w-[95%]">{selectedTopic.comment}</p>
                    </div>
                  </div>
                </div>
                <div className="w-[85%] mt-3 px-4" style={{ marginLeft: "80px" }}>
                  <textarea value={reply} onChange={(e) => setReply(e.target.value)} placeholder="Escreva sua resposta..."
                    className="w-full p-4 rounded-md h-48" style={{ backgroundColor: "#D9D9D999", border: "2px solid #7979794D", resize: "none" }} />
                  <div className="w-full flex justify-end mt-4 space-x-4">
                    <div className="rounded-[50px] p-[3px] transition-all duration-300 hover:opacity-90"
                      style={{ background: "linear-gradient(90deg, #F27B13, #39BFA7, #1F64BF)", width: "120px", height: "40px" }}>
                      <div className="rounded-[50px] w-full h-full flex items-center justify-center cursor-pointer"
                        style={{ backgroundColor: "#FFFFFF" }} onClick={() => setCurrentView("participar")}><p className="text-black text-sm font-mono">cancelar</p></div>
                    </div>
                    <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-small"
                      style={{ width: "150px", height: "40px" }} type="button" onClick={handleSendReply} disabled={isSubmittingReply}>
                      {isSubmittingReply ? "Enviando..." : "enviar resposta"}
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {isCreateOpen && (
            <div className="fixed inset-0 flex items-center justify-center z-50" onClick={() => setIsCreateOpen(false)}>
              {/* CORREÇÃO: Fundo semi-transparente para o backdrop-blur funcionar */}
              <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setIsCreateOpen(false)}></div>
              
              <div className="relative bg-[#F2F2F2] rounded-lg shadow-lg p-6 z-10 flex flex-col"
                style={{ width: "25%", minHeight: "500px", animation: "scaleIn 0.25s ease-out" }} onClick={(e) => e.stopPropagation()}>
                <button className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl" onClick={() => setIsCreateOpen(false)}>&times;</button>
                <h2 className="text-2xl font-semibold mb-4 text-center">Criar Tópico</h2>
                <div className="flex-1 overflow-auto flex flex-col space-y-4">
                  <div className="flex flex-col">
                    <label className="mb-1 font-semibold">Título</label>
                    <input type="text" placeholder="Título do tópico" className="w-full p-4 rounded-[16px]"
                      style={{ border: '1px solid #B5B5B5' }} value={newTopicTitle} onChange={(e) => setNewTopicTitle(e.target.value)} />
                  </div>
                  <div className="flex flex-col">
                    <label className="mb-1 font-semibold">Primeira mensagem</label>
                    <textarea placeholder="Comece a discussão..." className="w-full p-4 rounded-[16px]"
                      style={{ minHeight: "250px", resize: "none", border: '1px solid #B5B5B5' }}
                      value={newTopicComment} onChange={(e) => setNewTopicComment(e.target.value)} />
                  </div>
                </div>

                <div className="mt-6 flex justify-center space-x-3">
                  <div className="rounded-[50px] p-[3px] transition-all duration-300 hover:opacity-90"
                    style={{ background: "linear-gradient(90deg, #F27B13, #39BFA7, #1F64BF)", width: "120px", height: "40px" }}>
                    <div className="rounded-[50px] w-full h-full flex items-center justify-center cursor-pointer"
                      style={{ backgroundColor: "#FFFFFF" }} onClick={() => setCurrentView("participar")}><p className="text-black text-sm font-mono">Cancelar</p></div>
                  </div>
                  <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-small" style={{ width: "120px", height: "40px" }} type="button" onClick={handleCreateTopic} disabled={isSubmitting}>
                    {isSubmitting ? "Criando..." : "Criar"}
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