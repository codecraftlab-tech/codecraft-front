import { emailValidationYup as yup } from "@/utils/emailValidationYup";

export const emailSchema = yup.object({
  email: yup.string().required("Email é obrigatório").email("Email inválido").emailDomain(),
});
