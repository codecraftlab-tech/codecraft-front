import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import logo from "@/assets/icons/Camaleão_Logo_SVG.svg";
import { Header } from "@/components/common/Header";

export function NewPassword() {
  const [input1, setInput1] = useState("");
  const [input2, setInput2] = useState("");
  const [showPassword1, setShowPassword1] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);

  const hasUpperCase = (str: string): boolean => /[A-Z]/.test(str);
  const hasLowerCase = (str: string): boolean => /[a-z]/.test(str);
  const hasNumber = (str: string): boolean => /\d/.test(str);
  const hasSpecialChar = (str: string): boolean =>
    /[!@#$%^&*(),.?":{}|<>]/.test(str);
  const isValidLength = (str: string): boolean => str.length >= 8;

  const [validations, setValidations] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    specialChar: false,
  });

  const validatePassword = (password: string) => {
    setValidations({
      length: isValidLength(password),
      uppercase: hasUpperCase(password),
      lowercase: hasLowerCase(password),
      number: hasNumber(password),
      specialChar: hasSpecialChar(password),
    });
  };

  const handleInputChange1 = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInput1(value);
    validatePassword(value);
  };

  const handleInputChange2 = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput2(e.target.value);
  };

  const handleSubmit = () => {
    console.log("Submit", input1, input2);
  };

  const isFormValid =
    Object.values(validations).every(Boolean) && input1 === input2;

  return (
    <>
      <Header />
      <section className="flex justify-center items-center w-screen h-screen">
        <div
          className="bg-[#F5F7FA] shadow-lg rounded-[25px] w-[613px] h-[682px] p-6 flex flex-col justify-center items-center"
          style={{ boxShadow: "#1D20261A 0px 8px 32px" }}
        >
          <img
            src={logo}
            alt="Imagem do Card"
            className="w-[139px] h-[129px] object-contain"
          />

          <p
            className="text-[20px] text-center text-black font-bold"
            style={{ width: "228px", height: "26px" }}
          >
            Esqueceu sua senha?
          </p>

          <div className="text-[14px] text-[#353535] mt-4">
            <p style={{ width: "395px", height: "24px" }}>Sua senha deve conter:</p>
            <p style={{ width: "395px", color: validations.length ? "green" : "inherit" }}>
              * Mínimo de 8 caracteres
            </p>
            <p style={{ width: "395px", color: validations.uppercase ? "green" : "inherit" }}>
              * Pelo menos uma letra maiúscula
            </p>
            <p style={{ width: "395px", color: validations.lowercase ? "green" : "inherit" }}>
              * Pelo menos uma letra minúscula
            </p>
            <p style={{ width: "395px", color: validations.number ? "green" : "inherit" }}>
              * Pelo menos um número
            </p>
            <p style={{ width: "395px", color: validations.specialChar ? "green" : "inherit" }}>
              * Pelo menos um caractere especial (ex: ! @ # $ %)
            </p>
          </div>

          <div className="relative w-[515px]">
            <input
              type={showPassword1 ? "text" : "password"}
              placeholder="Digite sua nova senha"
              value={input1}
              onChange={handleInputChange1}
              className="w-[515px] h-[73px] mt-4 p-4 border-[1px] border-gray-300 rounded-[16px] focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span
              onClick={() => setShowPassword1(!showPassword1)}
              className="absolute right-4 top-[55%] transform -translate-y-1/2 cursor-pointer"
            >
              {showPassword1 ? <FiEyeOff size={24} /> : <FiEye size={24} />}
            </span>
          </div>

          <div className="relative w-[515px]">
            <input
              type={showPassword2 ? "text" : "password"}
              placeholder="Digite sua nova senha novamente"
              value={input2}
              onChange={handleInputChange2}
              className="w-[515px] h-[73px] mt-4 p-4 border-[1px] border-gray-300 rounded-[16px] focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span
              onClick={() => setShowPassword2(!showPassword2)}
              className="absolute right-4 top-[55%] transform -translate-y-1/2 cursor-pointer"
            >
              {showPassword2 ? <FiEyeOff size={24} /> : <FiEye size={24} />}
            </span>
          </div>

          <button
            onClick={handleSubmit}
            disabled={!isFormValid}
            className={`btn btn-gradient font-mono text-large w-[361px] h-[55px] mt-4 ${
              !isFormValid ? "bg-gray-400 cursor-not-allowed" : ""
            }`}
          >
            Redefinir senha
          </button>

          <div className="flex justify-center w-full mt-4">
            <p
              className="text-center font-bold text-[16px] text-[#1F64BF] underline mb-4"
              style={{ width: "118px", height: "19px" }}
            >
              Voltar ao login
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
