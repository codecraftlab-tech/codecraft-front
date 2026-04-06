import LOGO_PNG from "@/assets/icons/LOGO_PNG.png";
import STATUS_ICON from "@/assets/icons/STATUS_ ICON.png";
import { SearchBarTutor } from "@/components/common/SearchBarTutor/SearchBarTutor";

export function HeaderAdminPage() {
  return (
    <header className="w-full h-[10vh] bg-white/90 border border-[#D9D9D9] flex items-center justify-between px-6">
      <img
        src={LOGO_PNG}
        alt="Logo"
        className="h-[80%] w-auto object-contain"
      />

      <div className="flex items-center gap-4">
        <SearchBarTutor />
        <img
          src={STATUS_ICON}
          alt="Status Icon"
          className="h-[60%] object-contain cursor-pointer"
        />
      </div>
    </header>
  );
}
