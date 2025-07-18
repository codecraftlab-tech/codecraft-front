import * as yup from "yup";

export const phoneSchema = yup.object({
  phoneNumber: yup
    .string()
    .required("Telefone é obrigatório")
    .matches(/^\(?\d{2}\)?[\s-]?\d{4,5}[\s-]?\d{4}$/, "Telefone inválido"),
});
