import { emailValidationYup as yup } from "@/utils/emailValidationYup";

export const forgotPasswordSchema = yup.object({
  email: yup.string().required("E-mail obrigatório").email("E-mail inválido").emailDomain(),
});
