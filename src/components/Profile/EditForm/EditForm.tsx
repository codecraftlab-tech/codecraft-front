import { useEffect, useRef } from "react";
import { InputField } from "@/components/common/InputField";
import { Button } from "@/components/common/Button";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import toast, { Toaster } from "react-hot-toast";
import { EditFormData } from "@/interfaces/EditFormData";
import { api } from "@/services/api";

interface EditFormProps {
  onClose: () => void;
}

const schema = yup.object().shape({
  name: yup
    .string()
    .required("Nome é obrigatório")
    .min(2, "Nome deve ter pelo menos 2 caracteres")
    .test("nome-composto", "Por favor, insira seu nome completo (nome e sobrenome)", (value) => {
      if (!value) return false;
      const words = value.trim().split(/\s+/);
      return words.length >= 2;
    }),
  email: yup.string().required("Email é obrigatório").email("Email inválido"),
  dateOfBirth: yup
    .string()
    .required("Data de nascimento é obrigatória")
    .test("valida-data", "Data inválida", (value) => {
      if (!value) return false;
      const date = new Date(value);
      return !isNaN(date.getTime());
    })
    .test("data-no-passado", "Data de nascimento deve ser no passado", (value) => {
      if (!value) return false;
      const date = new Date(value);
      return date <= new Date();
    }),
  cpf: yup
    .string()
    .required("CPF é obrigatório")
    .matches(/^\d{3}\.\d{3}\.\d{3}\-\d{2}$/, "CPF deve estar no formato 999.999.999-99"),
  phoneNumber: yup
    .string()
    .required("Telefone é obrigatório")
    .matches(/^\(?\d{2}\)?[\s-]?\d{4,5}[\s-]?\d{4}$/, "Telefone inválido"),
  username: yup
    .string()
    .required("Nome de usuário é obrigatório")
    .min(3, "Usuário deve ter pelo menos 3 caracteres")
    .max(20, "Usuário deve ter no máximo 20 caracteres")
    .matches(/^[a-zA-Z0-9_]+$/, "Apenas letras, números e _ são permitidos"),
});

export function EditForm({ onClose }: EditFormProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EditFormData>({
    resolver: yupResolver(schema),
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

  async function onSubmit(data: EditFormData) {
    const payload = {
      name: data.name,
      email: data.email,
      cpf: data.cpf.replace(/\D/g, ""),
      phoneNumber: data.phoneNumber,
      dateOfBirth: new Date(data.dateOfBirth).toISOString(),
      username: data.username,
    };
    try {
      await api.patch("/api/update/data", payload);
      onClose();
    } catch (error: any) {
      toast.error("Erro inesperado");
    }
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
