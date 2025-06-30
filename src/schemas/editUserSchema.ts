import * as yup from "yup";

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
