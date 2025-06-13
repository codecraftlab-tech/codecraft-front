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
import { useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/dashboard");
  const [activeMenu, setActiveMenu] = useState<string | null>(isDashboard ? "dashboard" : null);
  const [userName] = useState("Omar");
  const sidebarRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const handleIconClick = (menu: string) => {
    if (isDashboard) return;
    setActiveMenu(activeMenu === menu ? null : menu);
  };

  useEffect(() => {
    if (isDashboard) return;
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

      <div
        ref={sidebarRef}
        style={{
          position: "relative",
          width: "107px",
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
          zIndex: 1,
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

      {activeMenu && (
        <div
          ref={panelRef}
          style={{
            width: "355px",
            height: "100vh",
            overflowY: "auto", 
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
            zIndex: 1000,
            clipPath:
              "polygon(0 0, calc(100% - 40px) 0, 100% 80px, 100% calc(100% - 80px), calc(100% - 40px) 100%, 0 100%)",
          }}
        >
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

          <img
            src={LogoPNG}
            alt="Logo"
            style={{ width: "224px", height: "83.51px", marginBottom: "30px" }}
          />

          <div
            className="font-mono"
            style={{
              marginTop: "10px",
              marginBottom: "32px",
              fontSize: "20px",
              fontWeight: "bold",
              color: "#333",
            }}
          >
            {userName}
          </div>

          <div className="font-mono" style={{ fontSize: "20px", marginBottom: "30px", fontWeight: "bold" }}>Dashboard</div>
          <div className="font-mono" style={{ fontSize: "20px", marginBottom: "40px", fontWeight: "bold" }}>Trilhas</div>
          <div className="font-mono" style={{ fontSize: "20px", marginBottom: "40px", fontWeight: "bold" }}>Fórum</div>
          <div className="font-mono" style={{ fontSize: "20px", marginBottom: "40px", fontWeight: "bold" }}>Bate-Papo</div>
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
      )}
    </div>
  );
};

export default Sidebar;
