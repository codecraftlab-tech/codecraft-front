import { Button } from "@/components/common/Button";
import codeCoin from "@/assets/icons/code-coin.png";
import avatar from "@/assets/icons/UserIcon.png";
import { capitalize } from "@/utils/format";
import { useUser } from "@/hooks/useUser";
import { ChangeEvent, useEffect, useRef } from "react";
import { Loading } from "@/components/common/Loading/Loading";
import { useLoggedInUserStorage } from "@/hooks/useLoggedInUserStorage";

export function UserData() {
  const { updateProfilePicture } = useUser();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { loggedInUser, loading, fetchUser } = useLoggedInUserStorage();
  const user = loggedInUser?.user ?? null;

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      await updateProfilePicture(e.target.files[0]);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  if (loading) return <Loading color="#ffffff" />;

  return (
    <>
      <div className="bg-white rounded-lg p-6 w-full">
        <div className="flex p-4 justify-between items-center mb-6">
          <div>
            <h2 className="text-heading-2 font-mono font-bold">Perfil</h2>
          </div>
          <div className="flex items-center justify-between w-1/2">
            <div className="flex-1 relative">
              <div className="w-full bg-gray-200 h-6 rounded-full overflow-hidden relative">
                <span className="font-mono text-white absolute left-30 top-1/10">1600XP</span>
                <div className="h-full bg-gradient-to-r from-[#1f64bf] to-[#39bfa7] rounded-full flex items-center justify-center text-white text-xs font-mono" style={{ width: "60%" }}></div>
              </div>
            </div>
            <img src={codeCoin} alt="Moeda do CodeCraft" className="w-14" />
          </div>
        </div>

        <div className="flex items-center gap-4 mb-4 pl-5">
          <div className="w-46 h-46 rounded-full overflow-hidden bg-blue-100 flex items-center justify-center">
            <img src={user?.image || avatar} alt="avatar do usuário" className="w-full" />
          </div>
          <div>
            <h3 className="text-heading-3 font-mono font-bold">{user?.name ? user.name.split(" ")[0] : "Aluno"}</h3>
            <div className="flex items-center text-sm text-gray-600 gap-1">
              <img src={codeCoin} alt="Moeda do CodeCraft" className="w-9" />
              <span>Ouro</span>
            </div>
          </div>
        </div>
        <div className="pl-5">
          <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-large" type="button" style={{ padding: "14px 28px", marginBottom: "50px" }} onClick={triggerFileSelect}>
            Alterar foto
          </Button>
          <input type="file" accept="image/*" ref={fileInputRef} className="hidden" onChange={handleFileChange} />
        </div>

        <div className="bg-gray-100 p-6 rounded-lg text-heading-6 font-mono mt-6 overflow-x-auto">
          <table className="min-w-full table-auto border-separate border-spacing-y-2">
            <tbody>
              <tr>
                <td className="border-b border-gray-200 font-bold py-2 whitespace-nowrap">E-mail</td>
                <td className="border-b border-gray-200 text-gray-600">{user?.email}</td>
              </tr>
              <tr>
                <td className="border-b border-gray-200 font-bold py-2 whitespace-nowrap">Data de Cadastro</td>
                <td className="border-b border-gray-200 text-gray-600">{user?.createdAt ? new Date(user.createdAt).toLocaleDateString("pt-BR") : "Data não disponível"}</td>
              </tr>
              <tr>
                <td className="border-b border-gray-200 font-bold py-2 whitespace-nowrap">Plano</td>
                <td className="border-b border-gray-200 text-gray-600">{capitalize(user?.plan)}</td>
              </tr>
              <tr>
                <td className="font-bold py-2 whitespace-nowrap">Tipo de Conta</td>
                <td className="text-gray-600">{capitalize(user?.role)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
