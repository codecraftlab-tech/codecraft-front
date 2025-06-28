import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { forgotPasswordSchema } from "@/schemas/forgotPasswordSchema";
import { Link } from "react-router-dom";
import logo from "@/assets/icons/Camaleão_Logo_SVG.svg";
import { Header } from "@/components/common/Header";
import { Toaster } from "react-hot-toast";
import { InputField } from "@/components/common/InputField";
import { useForgotPassword } from "@/hooks/useForgotPassword";

interface ForgotPasswordFormData {
  email: string;
}

export function ForgotPassword() {
  const { requestPasswordReset } = useForgotPassword();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormData>({
    resolver: yupResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    await requestPasswordReset(data.email);
  };

  return (
    <>
      <Toaster />
      <Header />

      <section className="flex justify-center items-center w-full min-h-screen overflow-hidden">
        <div className="bg-[#F5F7FA] shadow-lg rounded-[25px] py-6 px-20 flex flex-col justify-center items-center" style={{ boxShadow: "#1D20261A 0px 8px 32px" }}>
          <img src={logo} alt="Imagem do Card" className="w-[139px] h-[129px] object-contain" />
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col justify-center items-center gap-4" noValidate>
            <p className="text-[20px] text-center text-black font-mono font-bold">Esqueceu sua senha?</p>
            <p className="text-[14px] text-[#353535] text-center font-inter w-[395px] h-[34px] mb-4">Informe o e-mail associado à sua matrícula e enviaremos as instruções para você criar uma nova senha de acesso.</p>
            <InputField label="" type="email" placeholder="Digite seu email" {...register("email")} error={!!errors.email} errorMessage={errors.email?.message} />
            <button type="submit" disabled={isSubmitting} className="btn btn-gradient font-mono text-large w-[361px] h-[55px] mt-4">
              Redefinir senha
            </button>
            <div className="flex justify-center w-full mt-4">
              <Link to="/login">
                <p className="text-center font-inter font-bold text-[16px] text-[#1F64BF] underline mb-4 cursor-pointer">Voltar ao login</p>
              </Link>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
