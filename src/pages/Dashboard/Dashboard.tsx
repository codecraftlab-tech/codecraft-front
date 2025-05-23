import { CardPlaceholder } from "@/components/common/CardPlaceholder";
import Sidebar from "@/components/common/Sidebar/Sidebar";

export function Dashboard() {
  return (
    <>
      <div className="bg-black/75 flex gap-10">
        <Sidebar />
        <CardPlaceholder width="w-[482px]" height="h-[200px]" />
        <CardPlaceholder width="w-[482px]" height="h-[300px]" />
      </div>
    </>
  );
}
