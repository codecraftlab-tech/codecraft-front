import { cpf } from "cpf-cnpj-validator";
import { emailValidationYup as yup } from "@/utils/emailValidationYup";

export const editUserSchema = yup.object().shape({
  name: yup
    .string()
    .required("Nome é obrigatório")
    .min(2, "Nome deve ter pelo menos 2 caracteres")
    .test("nome-composto", "Por favor, insira seu nome completo (nome e sobrenome)", (value) => {
      if (!value) return false;
      const words = value.trim().split(/\s+/);
      return words.length >= 2;
    }),
  email: yup.string().required("Email é obrigatório").email("Email inválido").emailDomain(),
  birthDate: yup
    .string()
    .required("Data de nascimento é obrigatória")
    .test("valida-data", "Data inválida", (value) => {
      if (!value) return false;
      const [year, month, day] = value.split("-").map(Number);
      if (!year || !month || !day) return false;
      const inputDate = new Date(year, month - 1, day);
      if (isNaN(inputDate.getTime())) return false;
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return inputDate < today;
    }),
  cpf: yup
    .string()
    .required("CPF é obrigatório")
    .matches(/^\d{3}\.\d{3}\.\d{3}\-\d{2}$/, "CPF deve estar no formato 999.999.999-99")
    .test("cpf-valido", "CPF inválido", (value) => {
      if (!value) return false;
      return cpf.isValid(value);
    }),
  phoneNumber: yup
    .string()
    .required("Telefone é obrigatório")
    .matches(/^\(?\d{2}\)?[\s-]?\d{4,5}[\s-]?\d{4}$/, "Telefone inválido"),
});
