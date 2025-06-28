import * as yup from "yup";

export const resetPasswordSchema = yup
  .object({
    newPassword: yup
      .string()
      .required("Senha obrigatória")
      .min(8, "Mínimo 8 caracteres")
      .matches(/[A-Z]/, "1 letra maiúscula")
      .matches(/[a-z]/, "1 letra minúscula")
      .matches(/\d/, "1 número")
      .matches(/[!@#$%^&*(),.?":{}|<>]/, "1 caractere especial"),
    confirmPassword: yup
      .string()
      .oneOf([yup.ref("newPassword")], "As senhas não coincidem")
      .required("Confirme a senha"),
  })
  .required();

export type ResetFormData = yup.InferType<typeof resetPasswordSchema>;
