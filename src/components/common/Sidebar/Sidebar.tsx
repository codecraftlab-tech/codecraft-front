import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import UserIcon from "@/assets/icons/UserIcon.png";
import DashIcon from "@/assets/icons/DashIcon.png";
import TrilhaIcon from "@/assets/icons/TrilhaIcon.png";
import ForumIcon from "@/assets/icons/ForumIcon.png";
import ChatIcon from "@/assets/icons/ChatIcon.png";
import CalendarIcon from "@/assets/icons/CalendarIcon.png";
import MaterialsIcon from "@/assets/icons/MaterialsIcon.png";
import LogoPNG from "@/assets/Icons/Logo_PNG.png";
import LogoutIcon from "@/assets/icons/LogoutIcon.png";
import { Button } from "@/components/common/Button";

const Sidebar = () => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [userName] = useState("Omar");

  const sidebarRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const handleIconClick = (menu: string) => {
    setActiveMenu(activeMenu === menu ? null : menu);
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        panelRef.current &&
        !panelRef.current.contains(event.target as Node) &&
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target as Node)
      ) {
        setActiveMenu(null);
      }
    }

    if (activeMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [activeMenu]);

  const menuItems = [
    { key: "user", icon: UserIcon, alt: "User Icon" },
    { key: "dashboard", icon: DashIcon, alt: "Dashboard Icon" },
    { key: "trilha", icon: TrilhaIcon, alt: "Trilha Icon" },
    { key: "forum", icon: ForumIcon, alt: "Forum Icon" },
    { key: "chat", icon: ChatIcon, alt: "Chat Icon" },
    { key: "calendar", icon: CalendarIcon, alt: "Calendar Icon" },
    { key: "materials", icon: MaterialsIcon, alt: "Materials Icon" },
  ];

  return (
    <div style={{ display: "flex", position: "relative" }}>
      {/* CAMADA BASE PARA BORDA FAKE */}
      {activeMenu && (
        <div
          style={{
            position: "absolute",
            width: "107px",
            height: "100vh",
            backgroundColor: "white",
            zIndex: 0,
            bottom: 0,
          }}
        />
      )}

      {/* SIDEBAR PRINCIPAL */}
      <div
        ref={sidebarRef}
        style={{
          position: "relative",
          width: "100px",
          height: "100vh",
          background: "linear-gradient(to top, var(--color-green), var(--color-blue))",
          clipPath:
            "polygon(0 0, calc(100% - 30px) 0, 100% 40px, 100% calc(100% - 40px), calc(100% - 30px) 100%, 0 100%)",
          paddingTop: "160px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          gap: "24px",
          zIndex: 10,
        }}
      >
        {menuItems.map((item) => (
          <img
            key={item.key}
            src={item.icon}
            alt={item.alt}
            onClick={() => handleIconClick(item.key)}
            style={{
              width: "42px",
              height: "42px",
              objectFit: "contain",
              cursor: "pointer",
            }}
          />
        ))}

        <div style={{ marginTop: "auto", paddingTop: "24px", paddingBottom: "40px" }}>
          <Link to="/login">
            <img
              src={LogoutIcon}
              alt="Logout Icon"
              style={{
                width: "42px",
                height: "42px",
                objectFit: "contain",
                cursor: "pointer",
              }}
            />
          </Link>
        </div>
      </div>

      {/* SUBMENU LATERAL */}
        <div
          ref={panelRef}
          style={{
            width: "330px",
            height: "100vh", // atualizada
            overflowY: "auto", // adicionada
            backgroundColor: "white",
            position: "absolute",
            left: "107px",
            top: "0",
            padding: "40px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            color: "#333",
            zIndex: 1,
            clipPath:
              "polygon(0 0, calc(100% - 40px) 0, 100% 80px, 100% calc(100% - 80px), calc(100% - 40px) 100%, 0 100%)",
              transition: "transform 0.3s ease, opacity 0.3s ease",
              transform: activeMenu ? "translateX(0)" : "translateX(-100%)",
              opacity: activeMenu ? 1 : 0,
              pointerEvents: activeMenu ? "auto" : "none",
          }}
        >
          {/* FILL lateral para o recorte do clipPath */}
          <div
            style={{
              position: "absolute",
              left: "-30px",
              top: "0",
              width: "30px",
              height: "100%",
              backgroundColor: "white",
              zIndex: -1,
            }}
          />

          <Link to="/">
            <img
              src={LogoPNG}
              alt="Logo"
              style={{ width: "224px", height: "83.51px", marginBottom: "30px" }}
            />
          </Link>

          <div
            className="font-mono"
            style={{
              marginBottom: "30px",
              fontSize: "20px",
              fontWeight: "bold",
              color: "#333",
            }}
          >
            {userName}
          </div>

          <div className="font-mono" style={{ fontSize: "20px", marginBottom: "36px", fontWeight: "bold" }}>Dashboard</div>
          <div className="font-mono" style={{ fontSize: "20px", marginBottom: "36px", fontWeight: "bold" }}>Trilhas</div>
          <div className="font-mono" style={{ fontSize: "20px", marginBottom: "36px", fontWeight: "bold" }}>Fórum</div>
          <div className="font-mono" style={{ fontSize: "20px", marginBottom: "36px", fontWeight: "bold" }}>Bate-Papo</div>
          <div className="font-mono" style={{ fontSize: "20px", marginBottom: "36px", fontWeight: "bold" }}>Calendário</div>
          <div className="font-mono" style={{ fontSize: "20px", marginBottom: "36px", fontWeight: "bold" }}>Materiais</div>

          <div style={{ marginTop: "auto", paddingTop: "40px", width: "100%" }}>
            <Link to="/login">
              <Button
                btn="btn"
                btnType="btn-gradient"
                font="font-mono"
                text="text-large"
                style={{ width: "80%" }}
                type="button"
              >
                Logout
              </Button>
            </Link>
          </div>
        </div>
    </div>
  );
};

export default Sidebar;
