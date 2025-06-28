import { useEffect, useRef } from "react";
import { InputField } from "@/components/common/InputField";
import { Button } from "@/components/common/Button";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Toaster } from "react-hot-toast";
import { EditFormData } from "@/interfaces/EditFormData";
import { User } from "@/interfaces/User";
import { useUser } from "@/hooks/useUser";
import { editUserSchema } from "@/schemas/editUserSchema";

interface EditFormProps {
  onClose: () => void;
  user: User | null;
  onUserUpdate: (user: User) => void;
}

export function EditForm({ user, onUserUpdate, onClose }: EditFormProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const { updateUser } = useUser();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<EditFormData>({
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
        dateOfBirth: user.dateOfBirth?.split("T")[0] || "",
        cpf: user.cpf,
        phoneNumber: user.phoneNumber,
        username: user.username,
      });
    }
  }, [user, reset]);

  async function onSubmit(data: EditFormData) {
    const updatedUser = await updateUser(data);
    onUserUpdate(updatedUser);
    onClose();
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center" style={{ backgroundColor: "rgba(0, 0, 0, 0.9)" }} role="dialog" aria-modal="true" aria-labelledby="editFormTitle">
      <div>
        <Toaster />
      </div>
      <div ref={modalRef} className="bg-white rounded-xl py-8 px-16 w-full max-w-2xl shadow-lg">
        <h2 id="editFormTitle" className="text-2xl font-bold mb-6 font-mono">
          Editar Dados
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-1" noValidate>
          <InputField label="Nome" type="text" placeholder="Digite seu nome" {...register("name")} error={!!errors.name} errorMessage={errors.name?.message} />
          <InputField label="Nome de Usuário" type="text" placeholder="Digite seu nome de usuário" {...register("username")} error={!!errors.username} errorMessage={errors.username?.message} />
          <InputField label="Email" type="email" placeholder="Digite seu email" {...register("email")} error={!!errors.email} errorMessage={errors.email?.message} />
          <InputField label="Telefone" type="text" placeholder="Digite seu telefone" {...register("phoneNumber")} error={!!errors.phoneNumber} errorMessage={errors.phoneNumber?.message} />
          <InputField label="CPF" type="text" placeholder="Digite seu CPF" {...register("cpf")} error={!!errors.cpf} errorMessage={errors.cpf?.message} />
          <InputField label="Data de Nascimento" type="date" placeholder="Data de nascimento" {...register("dateOfBirth")} error={!!errors.dateOfBirth} errorMessage={errors.dateOfBirth?.message} />
          <div className="flex justify-center gap-4 mt-3">
            <Button type="button" btn="btn" btnType="btn-dark" font="font-mono" text="text-base" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" btn="btn" btnType="btn-gradient" font="font-mono" text="text-base">
              Salvar
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
