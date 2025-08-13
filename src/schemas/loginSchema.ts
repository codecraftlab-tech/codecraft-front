import { emailValidationYup as yup } from "@/utils/emailValidationYup";

export const loginSchema = yup.object({
  usernameOrEmail: yup.string().required("E-mail é obrigatório").email("Formato de e-mail inválido").emailDomain(),
  password: yup.string().required("Senha é obrigatória"),
});
