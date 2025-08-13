import { emailValidationYup as yup } from "@/utils/emailValidationYup";

export const signupSchema = yup.object().shape({
  email: yup.string().required("Email é obrigatório").email("Email inválido").emailDomain(),
  password: yup
    .string()
    .required("Senha é obrigatória")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()\-_=+{};:,<.>]).{8,}$/, "A senha deve conter ao menos 8 caracteres, incluindo letra maiúscula, minúscula, número e símbolo."),
  passwordConfirmation: yup
    .string()
    .oneOf([yup.ref("password")], "As senhas não coincidem!")
    .required("Confirmação de senha é obrigatória"),
});

export type SignupFormData = yup.InferType<typeof signupSchema>;
