import { Button } from "@/components/common/Button";

export function Config() {
  return (
    <div className="flex flex-col gap-5 p-7 bg-[#30333E] rounded-xl border border-blue-600 text-black">
      <div className="bg-white rounded-xl p-6 flex flex-col gap-4">
        <h3 className="text-black font-mono font-bold text-heading-5">Conta</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col pl-10">
            <div className="flex gap-11 py-2">
              <label className="font-mono text-xl font-bold">Nome</label>
              <a href="#" className="text-blue-600 font-inter font-bold underline">
                Alterar Nome
              </a>
            </div>
            <div className="flex gap-5 py-2">
              <label className="font-mono text-xl font-bold">E-mail</label>
              <a href="#" className="text-blue-600 font-inter font-bold underline">
                Alterar E-mail
              </a>
            </div>
            <div className="flex gap-8 py-2">
              <label className="font-mono text-xl font-bold">Senha</label>
              <a href="#" className="text-blue-600 font-inter font-bold underline">
                Alterar Senha
              </a>
            </div>
          </div>
          <div className="flex flex-col text-center">
            <div>
              <label htmlFor="birthdate" className="font-mono text-xl font-bold">Data de nascimento</label>
              <input id="birthdate" type="date" className="border border-gray-300 rounded-full px-4 py-2 text-md text-gray-700 w-2/4 font-inter" />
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
