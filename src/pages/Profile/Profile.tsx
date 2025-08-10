import { Sidebar } from "@/components/common/Sidebar/Sidebar";
import bgImage from "@/assets/images/particles-bg.png";
import certificadoImg from "@/assets/icons/Certificado-icon.png";
import configIcon from "@/assets/icons/Config-Icon.png";
import conquistasIcon from "@/assets/icons/Conquista-Icon.png";
import { SearchBar } from "@/components/common/SearchBar";
import { useContext, useEffect, useState } from "react";
import { Achievement } from "@/components/Profile/Achievements";
import { UserData } from "@/components/Profile/UserData";
import { Certificates } from "@/components/Profile/Certificates";
import { Config } from "@/components/Profile/Config";
import { CompleteForm } from "@/components/Profile/CompleteForm";
import { Toaster } from "react-hot-toast";
import { AuthContext } from "@/contexts/AuthContext";

export function Profile() {
  type ActiveTab = "conquistas" | "certificados" | "config" | null;
  type TabItem = {
    id: "conquistas" | "certificados" | "config";
    icon: string;
    alt: string;
    title: string;
    imgClass: string;
  };

  const [activeTab, setActiveTab] = useState<ActiveTab>("conquistas");
  const [showCompleteForm, setShowCompleteForm] = useState(false);
  const { loggedInUser, fetchUser, loading } = useContext(AuthContext);
  const user = loggedInUser?.user ?? null;

  const tabs: TabItem[] = [
    {
      id: "conquistas",
      icon: conquistasIcon,
      alt: "Ícone de conquistas",
      title: "Conquistas",
      imgClass: "w-8",
    },
    {
      id: "certificados",
      icon: certificadoImg,
      alt: "Ícone de certificado",
      title: "Trilhas Concluídas",
      imgClass: "w-7",
    },
    {
      id: "config",
      icon: configIcon,
      alt: "Ícone de configuração",
      title: "Configurações",
      imgClass: "w-8",
    },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "conquistas":
        return <Achievement />;
      case "certificados":
        return <Certificates />;
      case "config":
        return <Config />;
      default:
        return <Achievement />;
    }
  };

  useEffect(() => {
    if (user && !user.cpf) {
      setShowCompleteForm(true);
    }
  }, [user]);

  const handleUserUpdate = async () => {
    await fetchUser();
    setShowCompleteForm(false);
  };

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
      <Toaster />
      <div className="shadow-md fixed h-full">
        <Sidebar />
      </div>
      <div className="flex-1 ml-30 px-6">
        <header className="py-4 shadow-sm mb-6 border-b border-gray-200 flex justify-end">
          <div className="w-md">
            <SearchBar />
          </div>
        </header>
        <div className="max-h-screen grid grid-cols-2 gap-10">
          <UserData />
          <div className="flex-1 just">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-heading-3 font-mono font-bold text-white">{tabs.find((tab) => tab.id === (activeTab ?? "conquistas"))?.title}</h2>
                <a className="text-[#F27B13] underline font-inter text-md font-bold" href="#">
                  Ver todas
                </a>
              </div>
              <div className="flex items-center gap-3">
                {tabs.map(({ id, icon, alt, imgClass }) => (
                  <button key={id} onClick={() => setActiveTab(id)} className={`w-14 h-14 cursor-pointer bg-gradient-to-r from-[#39BFA7] to-[#F27B13] rounded-full flex items-center justify-center transition-all duration-300 ${activeTab === id ? "ring-4 ring-white" : "ring-0"}`}>
                    <img src={icon} alt={alt} className={`${imgClass} cursor-pointer`} />
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-4 w-full">{renderContent()}</div>
          </div>
        </div>
      </div>
      {showCompleteForm && <CompleteForm user={user} onClose={() => setShowCompleteForm(false)} onUserUpdate={handleUserUpdate} />}
    </div>
  );
}
