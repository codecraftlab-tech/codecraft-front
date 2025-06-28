import { Button } from "@/components/common/Button";
import { useState } from "react";
import { EditForm } from "@/components/Profile/EditForm";
import { User } from "@/interfaces/User";

interface ConfigProps {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
}

export function Config({ user, setUser }: ConfigProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleCloseModal() {
    setIsModalOpen(false);
  }

  return (
    <div className="flex flex-col gap-7 p-7 bg-[#30333E] rounded-xl border border-blue-600 text-black">
      {isModalOpen && <EditForm user={user} onClose={handleCloseModal} onUserUpdate={setUser} />}
      <div className="bg-white rounded-xl p-6 flex flex-col gap-4">
        <h3 className="text-black font-mono font-bold text-heading-5">Conta</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col pl-10">
            <div className="flex gap-11 py-2">
              <button className="bg-gradient-to-r from-[#1f64bf] to-[#39bfa7] text-white font-mono font-bold rounded-full px-6 py-2 cursor-pointer" onClick={() => setIsModalOpen(true)}>
                Alterar dados
              </button>
            </div>
            <div className="flex gap-8 py-2">
              <label className="font-mono text-xl font-bold">Senha</label>
              <a href="/reset-password" className="text-blue-600 font-inter font-bold underline">
                Alterar Senha
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 flex flex-col gap-4">
        <h3 className="text-black font-mono font-bold text-heading-5">Pagamento</h3>
        <div className="flex items-center justify-start gap-10 pl-10">
          <span className="font-mono text-xl font-bold">Gerenciar Plano</span>
          <a href="#" className="text-blue-600 font-inter font-bold underline">
            Adicionar Método de Pagamento
          </a>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 flex flex-col gap-4">
        <h3 className="text-black font-mono font-bold text-heading-5">Preferências</h3>
        <div className="pl-10">
          <label className="font-mono text-xl font-bold">Tema</label>
        </div>
        <div className="flex gap-6 pl-10">
          <label className="font-mono text-xl font-bold">Notificações</label>
          <div className="flex gap-4">
            {["E-mail", "Push", "Desligadas"].map((label, i) => (
              <label key={i} className="flex items-center gap-2 font-inter text-sm">
                <input type="radio" name="notificacoes" />
                {label}
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-8 mt-2">
        <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-large" type="submit" style={{ padding: "14px 28px" }}>
          Reportar Problema
        </Button>
        <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-large" type="submit" style={{ padding: "14px 28px" }}>
          Fale Conosco
        </Button>
      </div>
    </div>
  );
}
