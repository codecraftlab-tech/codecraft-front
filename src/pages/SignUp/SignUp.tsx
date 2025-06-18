import { useState } from "react";
import mascote from "@/assets/images/MASCOTE.png";
import logo from "@/assets/icons/LOGO_PNG.png";
import { InputField } from "@/components/common/InputField";
import { Button } from "@/components/common/Button";
import toast, { Toaster } from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";
import googleIcon from "@/assets/icons/google-1.png";
import gitHubIcon from "@/assets/icons/GIT-ICON.png";
import { ParticlesBackground } from "@/components/common/ParticlesBackground/ParticlesBackground.jsx";
import { api } from "@/services/api";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import bgImage from "@/assets/images/CADASTRO_BG_BLUR.png";
import { SignupFormData } from "@/interfaces/SignupFormData";

const TypedParticlesBackground = ParticlesBackground as React.ComponentType<{
  id: string;
  backgroundImage?: string;
}>;

const schema = yup.object().shape({
  email: yup.string().required("Email é obrigatório").email("Email inválido"),
  password: yup
    .string()
    .required("Senha é obrigatória")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()\-_=+{};:,<.>]).{8,}$/, "A senha deve conter ao menos 8 caracteres, incluindo letra maiúscula, minúscula, número e símbolo."),
  passwordConfirmation: yup
    .string()
    .oneOf([yup.ref("password")], "As senhas não coincidem!")
    .required("Confirmação de senha é obrigatória"),
});

export function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: yupResolver(schema),
    mode: "onChange",
  });

  async function onSubmit(data: SignupFormData) {
    try {
      await api.post("/api/users/register", data);
      toast.success("Cadastro realizado com sucesso!");
      navigate("/login");
    } catch (error) {
      console.error(error);
      toast.error("Erro ao cadastrar! Tente novamente.");
    }
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gradient-to-br from-blue-900 to-indigo-900">
      <Toaster />
      <TypedParticlesBackground id="particles" backgroundImage={bgImage} />
      <div className="hidden md:flex md:w-3/5 text-white flex-row items-center justify-center px-10 py-12 gap-0" style={{ zIndex: 0 }}>
        <div className="md:w-3/5">
          <h2 className="text-heading-2 font-bold mb-4 font-mono">Comece sua Jornada no CodeCraft!</h2>
          <p className="mb-6 max-w-md font-inter text-heading-5">Aprenda programação de forma personalizada e divertida com trilhas adaptativas, desafios gamificados e mentoria real.</p>
        </div>
        <div>
          <img className="w-142" src={mascote} alt="mascote camaleão" />
        </div>
      </div>

      <div
        className="w-full md:w-2/5 flex items-center justify-center bg-white"
        style={{
          clipPath: "polygon(80px 0, 100% 0, 100% 100%, 80px 100%, 0 calc(100% - 80px), 0 80px)",
        }}
      >
        <div className="w-full max-w-lg">
          <div className="flex items-center justify-center mb-6">
            <Link to="/">
              <img src={logo} alt="Logo CodeCraft" className="w-56" />
            </Link>
          </div>
          <h1 className="text-heading-4 font-bold mb-12 text-center font-mono">Cadastre-se Gratuitamente!</h1>

          <form onSubmit={handleSubmit(onSubmit)} className="max-w-sm mx-auto relative" noValidate>
            <InputField label="E-mail" type="email" placeholder="Digite seu email" {...register("email")} error={!!errors.email} errorMessage={errors.email?.message} />
            <InputField label="Senha" type={showPassword ? "text" : "password"} placeholder="Digite sua senha" showToggle showPassword={showPassword} onTogglePassword={() => setShowPassword(!showPassword)} {...register("password")} error={!!errors.password} errorMessage={errors.password?.message} />
            <InputField label="Confirme sua senha" type={showConfirmPassword ? "text" : "password"} placeholder="Confirme sua senha" showToggle showPassword={showConfirmPassword} onTogglePassword={() => setShowConfirmPassword(!showConfirmPassword)} {...register("passwordConfirmation")} error={!!errors.passwordConfirmation} errorMessage={errors.passwordConfirmation?.message} />
            <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-large" style={{ width: "100%" }} type="submit">
              Cadastrar
            </Button>
            <p className="mt-8 font-inter text-center text-sm text-gray-400">
              Já tem uma conta?{" "}
              <Link to={"/login"}>
                <span className="text-blue-600 font-semibold underline">Faça login</span>
              </Link>
            </p>
            <div className="flex justify-center gap-6 mt-10">
              <Button btn="btn" btnType="btn-gradient-border p-0.5 bg-gradient-to-r from-orange-500 via-green-400 to-blue-600 rounded-full h-14 w-40" font="font-mono" text="text-large" src={googleIcon} gradientBorder url="/">
                Google
              </Button>
              <Button btn="btn" btnType="btn-gradient-border p-0.5 bg-gradient-to-r from-blue-600 via-green-400 to-orange-500 rounded-full h-14 w-40" font="font-mono" text="text-large" src={gitHubIcon} gradientBorder url="/">
                GitHub
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
