import * as yup from "yup";
import validator from "validator";

yup.addMethod<yup.StringSchema>(yup.string, "emailValid", function (message = "Email inválido") {
  return this.test("valid-email", message, (value) => {
    return !!value && validator.isEmail(value);
  });
});

export { yup as emailValidationYup };
