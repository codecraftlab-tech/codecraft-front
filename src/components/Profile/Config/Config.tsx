import { Button } from "@/components/common/Button";
import { useUser } from "@/hooks/useUser";
import { Toaster } from "react-hot-toast";
import { phoneSchema } from "@/schemas/phoneSchema";
import { emailSchema } from "@/schemas/emailSchema";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { PhoneFormData } from "@/interfaces/PhoneFormData";
import { EmailFormData } from "@/interfaces/EmailFormData";
import { ThemeToggle } from "@/components/common/ThemeToggle";

export function Config() {
  const { updateUser } = useUser();

  const {
    register: registerPhone,
    handleSubmit: handleSubmitPhone,
    formState: { errors: errorsPhone },
    reset: resetPhone,
  } = useForm<PhoneFormData>({
    resolver: yupResolver(phoneSchema),
  });

  const {
    register: registerEmail,
    handleSubmit: handleSubmitEmail,
    formState: { errors: errorsEmail },
    reset: resetEmail,
  } = useForm<EmailFormData>({
    resolver: yupResolver(emailSchema),
  });

  async function onSubmitPhone(data: PhoneFormData) {
    await updateUser({ phoneNumber: data.phoneNumber });
    resetPhone();
  }

  async function onSubmitEmail(data: EmailFormData) {
    await updateUser({ email: data.email });
    resetEmail();
  }

  return (
    <>
      <Toaster />
      <div className="flex flex-col gap-7 p-7 bg-[#30333E] rounded-xl border border-blue-600 text-black">
        <div className="bg-[#F2F2F2] rounded-xl p-6 flex flex-col gap-4">
          <h3 className="text-black font-mono font-bold text-heading-5">Conta</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col pl-10">
              <div className="space-y-2">
                <div className="flex items-center gap-4">
                  <label htmlFor="phoneNumber" className="mb-1 font-mono font-bold text-xl">
                    Telefone
                  </label>
                  <form onSubmit={handleSubmitPhone(onSubmitPhone)} className="flex items-center gap-4">
                    <input id="phoneNumber" type="tel" placeholder="Digite seu telefone" className="flex-1 bg-white border border-gray-300 rounded-full px-4 py-2 font-mono focus:outline-none focus:ring-2 focus:ring-blue-500" {...registerPhone("phoneNumber")} />
                    <button className="bg-gradient-to-r from-[#1f64bf] to-[#39bfa7] text-white font-mono font-bold rounded-full px-6 py-2 cursor-pointer">Alterar</button>
                    {errorsPhone.phoneNumber && <p className="text-red-600 font-mono text-sm ml-4 whitespace-nowrap">{errorsPhone.phoneNumber.message}</p>}
                  </form>
                </div>
                <form onSubmit={handleSubmitEmail(onSubmitEmail)} noValidate className="flex items-center gap-4">
                  <label htmlFor="email" className="mb-1 pr-[24px] font-mono font-bold text-xl whitespace-nowrap">
                    E-mail
                  </label>
                  <div className="flex items-center gap-4">
                    <input id="email" type="email" placeholder="Digite seu e-mail" className="flex-1 bg-white border border-gray-300 rounded-full px-4 py-2 font-mono focus:outline-none focus:ring-2 focus:ring-blue-500" {...registerEmail("email")} />
                    <button className="bg-gradient-to-r from-[#1f64bf] to-[#39bfa7] opacity-50 cursor-not-allowed text-white font-mono font-bold rounded-full px-6 py-2" disabled>
                      Alterar
                    </button>
                    {errorsEmail.email && <p className="text-red-600 font-mono text-sm ml-4 whitespace-nowrap">{errorsEmail.email.message}</p>}
                  </div>
                </form>
              </div>
              <div className="flex gap-14 items-center py-2 mt-2">
                <label className="font-mono text-xl font-bold">Senha</label>
                <a href="/reset-password" className="text-blue-600 font-inter font-bold underline">
                  Alterar Senha
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[#F2F2F2] rounded-xl p-6 flex flex-col gap-4">
          <h3 className="text-black font-mono font-bold text-heading-5">Pagamento</h3>
          <div className="flex items-center justify-start gap-10 pl-10">
            <span className="font-mono text-xl font-bold">Gerenciar Plano</span>
            <a href="#" className="text-blue-600 font-inter font-bold underline">
              Adicionar Método de Pagamento
            </a>
          </div>
        </div>
        <div className="bg-[#F2F2F2] rounded-xl p-6 flex flex-col gap-4">
          <h3 className="text-black font-mono font-bold text-heading-5">Preferências</h3>
          <div className="flex pl-10 gap-6">
            <label className="font-mono text-xl font-bold">Tema</label>
            <ThemeToggle />
          </div>
          <div className="flex gap-6 pl-10">
            <label className="font-mono text-xl font-bold">Notificações</label>
            <div className="flex gap-4">
              {["E-mail", "Push", "Desligadas"].map((label, i) => (
                <label key={i} className="flex items-center gap-2 font-inter text-sm">
                  <input className="bg-white scale-125" type="radio" name="notificacoes" />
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
    </>
  );
}
