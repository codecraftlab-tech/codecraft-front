import { Sidebar } from "@/components/common/Sidebar/Sidebar";
import bgImage from "@/assets/images/particles-bg.jpg";
import certificadoImg from "@/assets/icons/Certificado-icon.png";
import configIcon from "@/assets/icons/Config-Icon.png";
import conquistasIcon from "@/assets/icons/Conquista-Icon.png";
import { SearchBar } from "@/components/common/SearchBar";
import { useEffect, useState } from "react";
import { Achievement } from "@/components/Profile/Achievements";
import { UserData } from "@/components/Profile/UserData";
import { Certificates } from "@/components/Profile/Certificates";
import { Config } from "@/components/Profile/Config";
import { User } from "@/interfaces/User";
import { api } from "@/services/api";
import { AuthContext } from "@/contexts/AuthContext";
import { useContext } from "react";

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
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const { setLoggedInUser } = useContext(AuthContext);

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

  useEffect(() => {
    async function fetchUser() {
      try {
        const stored = localStorage.getItem("loggedInUser");
        if (!stored) throw new Error("Token não encontrado.");

        const parsed = JSON.parse(stored);
        const token = parsed?.token;

        if (!token) throw new Error("Token inválido.");

        // const response = await api.get<User>("/api/users/me", {
        //   headers: {
        //     Authorization: `Bearer ${token}`,
        //   },
        // });

        // const updatedUserData = {
        //   token,
        //   user: response.data,
        // };

        // setUser(response.data);
        // setLoggedInUser(updatedUserData);
        // localStorage.setItem("loggedInUser", JSON.stringify({ token, user: response.data }));
        setLoading(false);
      } catch (error) {
        console.error("Erro ao carregar dados do usuário:", error);
      }
    }

    fetchUser();
  }, []);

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

  return loading ? (
    <div>
      <p className="text-white p-10">Carregando perfil...</p>;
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

      <div className="flex-1 ml-30 px-6">
        <header className="py-4 shadow-sm mb-6 border-b border-gray-200 flex justify-end">
          <div className="w-md">
            <SearchBar />
          </div>
        </header>

        <div className="max-h-screen grid grid-cols-2 gap-10">
          <UserData user={user} />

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
    </div>
  );
}
