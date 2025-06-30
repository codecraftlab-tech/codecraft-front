import * as yup from "yup";

export const loginSchema = yup.object({
  usernameOrEmail: yup.string().required("E-mail é obrigatório").email("Formato de e-mail inválido"),
  password: yup.string().required("Senha é obrigatória"),
});
