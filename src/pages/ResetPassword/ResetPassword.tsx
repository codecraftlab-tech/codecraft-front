import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { Header } from "@/components/common/Header";
import { Link, useNavigate } from "react-router-dom";
import logo from "@/assets/icons/Camaleão_Logo_SVG.svg";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import toast, { Toaster } from "react-hot-toast";
import { InputField } from "@/components/common/InputField";
import { AuthContext } from "@/contexts/AuthContext";
import { api } from "@/services/api";

const schema = yup
  .object({
    newPassword: yup
      .string()
      .required("Senha obrigatória")
      .min(8, "Mínimo 8 caracteres")
      .matches(/[A-Z]/, "1 letra maiúscula")
      .matches(/[a-z]/, "1 letra minúscula")
      .matches(/\d/, "1 número")
      .matches(/[!@#$%^&*(),.?":{}|<>]/, "1 caractere especial"),
    confirmPassword: yup
      .string()
      .oneOf([yup.ref("newPassword")], "As senhas não coincidem")
      .required("Confirme a senha"),
  })
  .required();

type ResetFormData = yup.InferType<typeof schema>;

export function ResetPassword() {
  const { loggedInUser } = useContext(AuthContext);
  const token = loggedInUser?.token || JSON.parse(localStorage.getItem("loggedInUser") || "{}")?.token;
  const navigate = useNavigate();
  const [showPassword1, setShowPassword1] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<ResetFormData>({
    resolver: yupResolver(schema),
  });

  const passwordRules = [
    { key: "length", label: "* Mínimo de 8 caracteres" },
    { key: "uppercase", label: "* Pelo menos uma letra maiúscula" },
    { key: "lowercase", label: "* Pelo menos uma letra minúscula" },
    { key: "number", label: "* Pelo menos um número" },
    { key: "specialChar", label: "* Pelo menos um caractere especial (ex: ! @ # $ %)" },
  ];

  const currentPassword = watch("newPassword") || "";
  const validations = {
    length: currentPassword.length >= 8,
    uppercase: /[A-Z]/.test(currentPassword),
    lowercase: /[a-z]/.test(currentPassword),
    number: /\d/.test(currentPassword),
    specialChar: /[!@#$%^&*(),.?":{}|<>]/.test(currentPassword),
  };

  const onSubmit = async (data: ResetFormData) => {
    try {
      if (!token) throw new Error("Token não encontrado.");

      const payload = {
        token,
        newPassword: data.newPassword,
      };

      await api.post("/api/auth/password/reset", payload);
      navigate("/login");
    } catch (error) {
      console.error("Erro:", error);
      toast.error("Erro ao redefinir senha.");
    }
  };

  return (
    <>
      <Toaster />
      <Header />
      <div className="flex w-full min-h-screen overflow-hidden">
        <section className="flex justify-center items-center flex-1">
          <div className="bg-[#F5F7FA] shadow-lg rounded-[25px] w-[613px] h-[583px] p-6 flex flex-col justify-center items-center" style={{ boxShadow: "#1D20261A 0px 8px 32px" }}>
            <div className="flex flex-row items-start gap-4 mb-4">
              <img src={logo} alt="Imagem do Card" className="w-[125px] h-[120px] object-contain" />
              <div className="text-[14px] text-[#353535] font-inter">
                <p className="text-[20px] text-black font-bold mb-2 font-mono">Redefinição de Senha</p>
                <p className="mb-1">Sua senha deve conter:</p>
                {passwordRules.map((rule) => (
                  <p key={rule.key} style={{ color: validations[rule.key as keyof typeof validations] ? "green" : "#353535" }}>
                    {rule.label}
                  </p>
                ))}
              </div>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="w-[515px]" noValidate>
              <InputField type={showPassword1 ? "text" : "password"} label="" toggleIconTop="inset-y-0" placeholder="Digite sua nova senha" showToggle showPassword={showPassword1} onTogglePassword={() => setShowPassword1(!showPassword1)} {...register("newPassword")} error={!!errors.newPassword} errorMessage={errors.newPassword?.message} />
              <InputField type={showPassword2 ? "text" : "password"} label="" toggleIconTop="inset-y-0" placeholder="Digite sua nova senha novamente" showToggle showPassword={showPassword2} onTogglePassword={() => setShowPassword2(!showPassword2)} {...register("confirmPassword")} error={!!errors.confirmPassword} errorMessage={errors.confirmPassword?.message} />
              <button type="submit" className="btn btn-gradient font-mono text-large w-full h-[55px] mt-6">
                Redefinir senha
              </button>
            </form>
            <div className="flex justify-center w-full mt-4">
              <Link to="/login" className="text-center font-bold text-[16px] text-[#1F64BF] underline mb-2">
                Voltar ao login
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
