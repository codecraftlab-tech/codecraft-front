import Sidebar from "@/components/common/Sidebar/Sidebar";
import bgImage from "@/assets/images/particles-bg.jpg";
import certificadoImg from "@/assets/icons/Certificado-icon.png";
import configIcon from "@/assets/icons/Config-Icon.png";
import conquistasIcon from "@/assets/icons/Conquista-Icon.png";
import { SearchBar } from "@/components/common/SearchBar";
import { useState } from "react";
import { Achievement } from "@/components/common/Profile/Achievements";
import { UserData } from "@/components/common/Profile/UserData";

export function Profile() {
  type ActiveTab = "conquistas" | "certificados" | "config" | null;
  type TabItem = {
  id: "conquistas" | "certificados" | "config";
  icon: string;
  alt: string;
  imgClass: string;
};

  const [activeTab, setActiveTab] = useState<ActiveTab>(null);
  
  const tabs: TabItem[] = [
    {
      id: "conquistas",
      icon: conquistasIcon,
      alt: "Ícone de conquistas",
      imgClass: "w-8",
    },
    {
      id: "certificados",
      icon: certificadoImg,
      alt: "Ícone de certificado",
      imgClass: "w-7",
    },
    {
      id: "config",
      icon: configIcon,
      alt: "Ícone de configuração",
      imgClass: "w-8",
    },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "conquistas":
        return <Achievement />;
      case "certificados":
        return;
      case "config":
        return;
      default:
        return <Achievement />;
    }
  };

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

      <div className="flex-1 ml-30 px-6">
        <header className="py-4 shadow-sm mb-6 border-b border-gray-200 flex justify-end">
          <div className="w-md">
            <SearchBar />
          </div>
        </header>

        <div className="max-h-screen p-6 grid grid-cols-2 gap-10">
          <UserData />

          <div className="flex-1 just">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-heading-3 font-mono font-bold text-white">Conquistas</h2>
                <a className="text-[#F27B13] underline font-inter text-md font-bold" href="#">
                  Ver todas
                </a>
              </div>
              <div className="flex items-center gap-3">
                {tabs.map(({ id, icon, alt, imgClass }) => (
                  <button key={id} onClick={() => setActiveTab(id)} className="w-14 h-14 cursor-pointer bg-gradient-to-r from-[#39BFA7] to-[#F27B13] rounded-full flex items-center justify-center transition-all duration-300 hover:border-3 border-transparent hover:border-white hover:scale-105">
                    <img src={icon} alt={alt} className={`${imgClass} cursor-pointer`} />
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-4 w-full">{renderContent()}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
