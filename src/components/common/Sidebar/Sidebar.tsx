import { useState, useRef, useEffect, useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import UserIcon from "@/assets/icons/UserIcon.png";
import DashIcon from "@/assets/icons/DashIcon.png";
import TrilhaIcon from "@/assets/icons/TrilhaIcon.png";
import ForumIcon from "@/assets/icons/ForumIcon.png";
import MaterialsIcon from "@/assets/icons/MaterialsIcon.png";
import LogoPNG from "@/assets/Icons/Logo_PNG.png";
import LogoutIcon from "@/assets/icons/LogoutIcon.png";
import { Button } from "@/components/common/Button";
import coroaPremium from "@/assets/icons/CoroaPremium2.png";
import { AuthContext } from "@/contexts/AuthContext";
import { Loading } from "../Loading/Loading";
import { useEnrollment } from "@/hooks/useEnrollment";

export function Sidebar() {
  const { loggedInUser, loading } = useContext(AuthContext);
  const user = loggedInUser?.user ?? null;
  const location = useLocation();
  const isDashboard = location.pathname.startsWith("/dashboard");
  const [activeMenu, setActiveMenu] = useState<string | null>(isDashboard ? "dashboard" : null);
  const userName = user?.name?.trim() ? user.name.trim().split(" ")[0] : "Aluno";
  const sidebarRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { enrollments, loading: enrollmentLoading } = useEnrollment();
  const hasEnrollments = enrollments.length > 0;

  const menuItems = [
    { key: userName, icon: UserIcon, alt: "User Icon", route: "/profile", crown: false },
    { key: "dashboard", icon: DashIcon, alt: "Dashboard Icon", route: "/dashboard", crown: false },
    { key: "trilhas", icon: TrilhaIcon, alt: "Trilha Icon", route: hasEnrollments ? "/your-tracks" : "/trails", crown: false },
    { key: "fórum", icon: ForumIcon, alt: "Forum Icon", route: "/forum", crown: false },
    { key: "materiais", icon: MaterialsIcon, alt: "Materials Icon", route: "/materials", crown: true },
  ];

  const handleIconClick = (menu: string) => {
    if (isDashboard) return;
    setActiveMenu(activeMenu === menu ? null : menu);
  };

  function handleLogOut() {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  }

  useEffect(() => {
    if (isDashboard) return;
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

  if (loading || enrollmentLoading) {
    return <Loading color="#ffffff" />;
  }

  return (
    <div className="relative flex">
      {activeMenu && <div className="absolute w-[107px] h-screen bg-white z-0 bottom-0" />}
      <div
        ref={sidebarRef}
        className="relative w-[107px] h-screen bg-gradient-to-t from-[var(--color-green)] to-[var(--color-blue)] pt-[160px] flex flex-col items-center gap-6 z-10"
        style={{
          clipPath: "polygon(0 0, calc(100% - 30px) 0, 100% 40px, 100% calc(100% - 40px), calc(100% - 30px) 100%, 0 100%)",
        }}
      >
        {menuItems.map((item) => {
          const isActiveRoute = location.pathname.startsWith(item.route);
          return (
            <div key={item.key} className={`w-full flex justify-center ${isActiveRoute ? "border-l-4 border-white" : ""}`}>
              <Link
                to={item.route}
                onClick={() => handleIconClick(item.key)}
                className="flex items-center justify-center w-[42px] h-[42px]"
              >
                {item.key === userName && user?.image ? (
                  <img
                    src={`${user.image}?t=${Date.now()}`}
                    alt={`${userName} avatar`}
                    className="w-[42px] h-[42px] object-cover rounded-full cursor-pointer hover:scale-[1.2] transition-transform"
                  />
                ) : (
                  <img
                    src={item.icon}
                    alt={item.alt}
                    className="w-[42px] h-[42px] object-contain cursor-pointer hover:scale-[1.2] transition-transform"
                  />
                )}
              </Link>
            </div>
          );
        })}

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
          style={{
            clipPath:
              "polygon(0 0, calc(100% - 40px) 0, 100% 80px, 100% calc(100% - 80px), calc(100% - 40px) 100%, 0 100%)",
          }}
        >
          <div className="bg-white z-[-1]" />
          <div className="flex w-full items-center justify-center mb-12">
            <Link to="/">
              <img src={LogoPNG} alt="Logo" className="w-56 cursor-pointer" />
            </Link>
          </div>
          <div className="flex flex-col gap-6">
            {menuItems.map(({ key, route, crown }) => {
              const isActive = location.pathname.startsWith(route);
              return (
                <Link
                  key={key}
                  to={route}
                  className="group font-mono text-xl font-extrabold h-10 flex items-center"
                >
                  <div className="relative">
                    <span className="cursor-pointer flex gap-2 items-center">
                      {key.charAt(0).toUpperCase() + key.slice(1)}
                      {crown && <img src={coroaPremium} alt="Coroa" className="w-6" />}
                    </span>
                    <span
                      className={`absolute left-1/2 -translate-x-1/2 bottom-0 h-0.5 bg-[var(--color-blue-light)] transition-all duration-500 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </div>
                </Link>
              );
            })}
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
