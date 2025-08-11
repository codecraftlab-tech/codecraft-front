import { useEffect, useRef } from "react";
import { InputField } from "@/components/common/InputField";
import { Button } from "@/components/common/Button";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Toaster } from "react-hot-toast";
import { CompleteFormData } from "@/interfaces/CompleteFormData";
import { User } from "@/interfaces/User";
import { useUser } from "@/hooks/useUser";
import { editUserSchema } from "@/schemas/editUserSchema";
import logo from "@/assets/icons/LOGO_SVG.svg";
import { formatCPF } from "@/utils/formatCPF";

interface CompleteFormProps {
  onClose: () => void;
  user: User | null;
  onUserUpdate: (user: User) => void;
}

export function CompleteForm({ user, onUserUpdate, onClose }: CompleteFormProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const { updateUser } = useUser();

  const inputFields = [
    { name: "name", label: "Nome", type: "text", placeholder: "Digite seu nome completo" },
    { name: "email", label: "E-mail", type: "email", placeholder: "Digite seu email" },
    { name: "cpf", label: "CPF", type: "text", placeholder: "Digite seu CPF" },
    { name: "phoneNumber", label: "Telefone", type: "text", placeholder: "Digite seu telefone" },
    { name: "birthDate", label: "Data de Nascimento", type: "date", placeholder: "Data de nascimento" },
  ];

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<CompleteFormData>({
    resolver: yupResolver(editUserSchema),
  });

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  useEffect(() => {
    if (user) {
      reset({
        name: user.name,
        email: user.email,
        birthDate: user.birthDate?.split("T")[0] || "",
        cpf: user.cpf,
        phoneNumber: user.phoneNumber,
      });
    }
  }, [user, reset]);

  async function onSubmit(data: CompleteFormData) {
    const updatedUser = await updateUser(data);
    onUserUpdate(updatedUser);
    onClose();
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center" style={{ backgroundColor: "rgba(0, 0, 0, 0.9)" }} role="dialog" aria-modal="true" aria-labelledby="completeFormTitle">
      <div>
        <Toaster />
      </div>
      <div ref={modalRef} className="bg-[#F2F2F2] rounded-xl py-8 px-16 w-full max-w-2xl shadow-lg">
        <div className="flex justify-between items-center">
          <div>
            <h2 id="completeFormTitle" className="text-2xl font-bold font-mono">
              Complete sua conta
            </h2>
          </div>
          <div>
            <img src={logo} alt="CodeCraft Logo" className="w-56" />
          </div>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-1" noValidate>
          {inputFields.map(({ name, label, type, placeholder }) => {
            const fieldValue = watch(name as keyof CompleteFormData) || "";
            return (
              <InputField
                key={name}
                className="bg-white"
                label={label}
                type={type}
                placeholder={placeholder}
                {...register(name as keyof CompleteFormData)}
                value={name === "cpf" ? fieldValue : undefined}
                onChange={(e) => {
                  if (name === "cpf") {
                    setValue("cpf", formatCPF(e.target.value));
                  } else {
                    setValue(name as keyof CompleteFormData, e.target.value);
                  }
                }}
                error={!!errors[name as keyof CompleteFormData]}
                errorMessage={errors[name as keyof CompleteFormData]?.message}
              />
            );
          })}
          <div className="flex justify-center mt-3">
            <Button type="submit" btn="btn" btnType="btn-gradient" font="font-mono" text="text-base">
              Confirmar dados
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
