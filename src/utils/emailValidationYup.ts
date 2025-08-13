import * as yup from "yup";

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|com\.br|org|net|io|gov|edu)$/i;

yup.addMethod<yup.StringSchema>(yup.string, "emailDomain", function (message = "Domínio de e-mail não permitido") {
  return this.test("valid-domain", message, (value) => {
    return !!value && emailRegex.test(value);
  });
});

export { yup as emailValidationYup };
