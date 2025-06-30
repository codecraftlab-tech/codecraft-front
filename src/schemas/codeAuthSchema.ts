import * as yup from "yup";

export const codeAuthSchema = yup.object({
  code: yup
    .string()
    .required("Código é obrigatório")
    .matches(/^\d{6}$/, "O código deve ter 6 dígitos numéricos"),
});
