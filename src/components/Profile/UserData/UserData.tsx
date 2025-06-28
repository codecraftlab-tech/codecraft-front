import { Button } from "@/components/common/Button";
import codeCoin from "@/assets/icons/code-coin.png";
import avatar from "@/assets/icons/UserIcon.png";
import { User } from "@/interfaces/User";

interface UserDataProps {
  user: User | null;
}

export function UserData({ user }: UserDataProps) {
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
            <img src={avatar} alt="avatar do usuário" className="w-full" />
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
          <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-large" type="submit" style={{ padding: "14px 28px", marginBottom: "50px" }}>
            Alterar foto
          </Button>
        </div>

        <div className="bg-gray-100 p-6 rounded-lg text-heading-6 font-mono space-y-2 mt-6">
          <div className="flex gap-47 border-b border-gray-200 py-2">
            <span className="font-bold">E-mail</span>
            <span className="text-gray-600">{user?.email}</span>
          </div>
          <div className="flex gap-14 border-b border-gray-200 py-2">
            <span className="font-bold">Data de Cadastro</span>
            <span className="text-gray-600">25/04/2025</span>
          </div>
          <div className="flex gap-50 border-b border-gray-200 py-2">
            <span className="font-bold">Plano</span>
            <span className="text-gray-600">Gratuito</span>
          </div>
          <div className="flex gap-50 border-b border-gray-200 py-2">
            <span className="font-bold">Senha</span>
            <span className="text-gray-600">************</span>
          </div>
        </div>
      </div>
    </>
  );
}
