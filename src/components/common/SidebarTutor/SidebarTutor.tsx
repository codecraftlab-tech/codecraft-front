import { useState, useRef, useEffect, useContext } from "react";
import UserIcon from "@/assets/icons/UserIcon.png";
import DashIcon from "@/assets/icons/DashIcon.png";
import UsuariosIcon from "@/assets/icons/Usuarios-icon.png";
import TrilhaIcon from "@/assets/icons/TrilhaIcon.png";
import ForumIcon from "@/assets/icons/ForumIcon.png"; 
import TutoresIcon from "@/assets/icons/tutores-icon.png";
import ModeracaoIcon from "@/assets/icons/moderacao-icon.png";
import ConfigIcon from "@/assets/icons/config-icon.png";
import LogoPNG from "@/assets/Icons/Logo_PNG.png";
import LogoutIcon from "@/assets/icons/LogoutIcon.png";
import { Button } from "@/components/common/Button";
import { AuthContext } from "@/contexts/AuthContext";
import { Loading } from "../Loading/Loading";

export function SidebarTutor() {
  const { loggedInUser, loading } = useContext(AuthContext);
  const user = loggedInUser?.user ?? null;
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const userName = user?.name?.trim() ? user.name.trim().split(" ")[0] : "Tutor";
  const sidebarRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const menuItems = [
    { key: userName, icon: UserIcon, alt: "User Icon" },
    { key: "dashboard", icon: DashIcon, alt: "Dashboard Icon" },
    { key: "usuarios", icon: UsuariosIcon, alt: "Usuarios Icon" },
    { key: "trilhas", icon: TrilhaIcon, alt: "Trilha Icon" },
    { key: "materiais e comunidade", icon: ForumIcon, alt: "Materiais e Comunidade Icon" },
    { key: "tutores", icon: TutoresIcon, alt: "Tutores Icon" },
    { key: "moderação", icon: ModeracaoIcon, alt: "Moderação Icon" },
    { key: "configuração", icon: ConfigIcon, alt: "Configuração Icon" },
  ];

  const handleIconClick = (menu: string) => {
    setActiveMenu(activeMenu === menu ? null : menu);
  };

  function handleLogOut() {
    localStorage.removeItem("loggedInUser");
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(event.target as Node) &&
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target as Node)
      ) {
        setActiveMenu(null);
      }
    };

    if (activeMenu) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [activeMenu]);

  if (loading) return <Loading color="#ffffff" />;

  return (
    <div className="relative flex">
      {activeMenu && <div className="absolute w-[107px] h-screen bg-white z-0 bottom-0" />}
      <div
        ref={sidebarRef}
        className="relative w-[107px] h-screen bg-gradient-to-t from-[var(--color-green)] to-[var(--color-blue)] pt-[160px] flex flex-col items-center gap-6 z-10"
      >
        {menuItems.map((item) => (
          <div
            key={item.key}
            className="w-full flex justify-center"
          >
            <div
              onClick={() => handleIconClick(item.key)}
              className="flex items-center justify-center w-[42px] h-[42px] cursor-pointer hover:scale-[1.2] transition-transform"
            >
              {item.key === userName && user?.image ? (
                <img
                  src={`${user.image}?t=${Date.now()}`}
                  alt={`${userName} avatar`}
                  className="w-[42px] h-[42px] object-cover rounded-full"
                />
              ) : (
                <img
                  src={item.icon}
                  alt={item.alt}
                  className="w-[42px] h-[42px] object-contain"
                />
              )}
            </div>
          </div>
        ))}

        <div className="mt-auto pt-6 pb-10">
          <button onClick={handleLogOut}>
            <img
              src={LogoutIcon}
              alt="Logout Icon"
              className="w-[42px] h-[42px] object-contain cursor-pointer hover:scale-[1.2] transition-transform"
            />
          </button>
        </div>
      </div>

      {activeMenu && (
        <div
          ref={panelRef}
          className="absolute left-[107px] top-0 w-[355px] h-screen overflow-y-auto bg-white py-10 px-6 flex flex-col items-start text-gray-800 z-[1000]"
        >
          <div className="flex w-full items-center justify-center mb-12">
            <img src={LogoPNG} alt="Logo" className="w-56" />
          </div>
          <div className="flex flex-col gap-6">
            {menuItems.map(({ key }) => (
              <div
                key={key}
                className="group font-mono text-xl font-extrabold h-10 flex items-center cursor-pointer"
              >
                <span className="flex gap-2 items-center">
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </span>
                <span className="absolute left-1/2 -translate-x-1/2 bottom-0 h-0.5 bg-[var(--color-blue-light)] transition-all duration-500 w-0 group-hover:w-full" />
              </div>
            ))}
          </div>
          <div className="mt-auto pt-10 w-full">
            <Button
              btn="btn"
              btnType="btn-gradient"
              font="font-mono"
              text="text-large"
              className="w-4/5"
              type="button"
              onClick={handleLogOut}
            >
              Logout
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
