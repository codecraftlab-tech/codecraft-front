import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import logo from "@/assets/icons/Camaleão_Logo_SVG.svg";
import { Header } from "@/components/common/Header";
import { Link } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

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
    if (input1 !== input2) {
      toast.error("As senhas não coincidem");
      return;
    }

    if (!Object.values(validations).every(Boolean)) {
      toast.error("A senha não atende aos requisitos");
      return;
    }

    console.log("Submit", input1, input2);
  };

  const isFormValid =
    Object.values(validations).every(Boolean) && input1 === input2;

  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <Header />
      <div className="flex w-full min-h-screen overflow-hidden">
        <section className="flex justify-center items-center flex-1">
          <div
            className="bg-[#F5F7FA] shadow-lg rounded-[25px] w-[613px] h-[583px] p-6 flex flex-col justify-center items-center"
            style={{ boxShadow: "#1D20261A 0px 8px 32px" }}
          >
            <div className="flex flex-row items-start gap-4 mb-4">
              <img
                src={logo}
                alt="Imagem do Card"
                className="w-[125px] h-[120px] object-contain"
              />

              <div className="text-[14px] text-[#353535] font-inter">
                <p className="text-[20px] text-black font-bold mb-2 font-mono">
                  Redefinição de Senha
                </p>
                <p className="mb-1">Sua senha deve conter:</p>
                <p style={{ color: validations.length ? "green" : "inherit" }}>
                  * Mínimo de 8 caracteres
                </p>
                <p
                  style={{
                    color: validations.uppercase ? "green" : "inherit",
                  }}
                >
                  * Pelo menos uma letra maiúscula
                </p>
                <p
                  style={{
                    color: validations.lowercase ? "green" : "inherit",
                  }}
                >
                  * Pelo menos uma letra minúscula
                </p>
                <p
                  style={{ color: validations.number ? "green" : "inherit" }}
                >
                  * Pelo menos um número
                </p>
                <p
                  style={{
                    color: validations.specialChar ? "green" : "inherit",
                  }}
                >
                  * Pelo menos um caractere especial (ex: ! @ # $ %)
                </p>
              </div>
            </div>

            <div className="relative w-[515px]">
              <input
                type={showPassword1 ? "text" : "password"}
                placeholder="Digite sua nova senha"
                value={input1}
                onChange={handleInputChange1}
                className="w-[515px] h-[73px] mt-2 p-4 border-[1px] border-gray-300 rounded-[16px] focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <span
                onClick={() => setShowPassword1(!showPassword1)}
                className="absolute right-4 top-[60%] transform -translate-y-1/2 cursor-pointer"
                style={{ color: "#797979" }}
              >
                {showPassword1 ? <FaEyeSlash size={22} /> : <FaEye size={22} />}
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
                className="absolute right-4 top-[60%] transform -translate-y-1/2 cursor-pointer"
                style={{ color: "#797979" }}
              >
                {showPassword2 ? <FaEyeSlash size={22} /> : <FaEye size={22} />}
              </span>
            </div>

            <Link
              to={isFormValid ? "/Autenticationfactor" : "#"}
              onClick={(e) => {
                if (!isFormValid) {
                  e.preventDefault();
                  handleSubmit();
                }
              }}
              className="w-full flex justify-center"
            >
              <button
                disabled={!isFormValid}
                className={`btn btn-gradient font-mono text-large w-[361px] h-[55px] mt-8 ${
                  !isFormValid ? "bg-gray-400 cursor-not-allowed" : ""
                }`}
              >
                Redefinir senha
              </button>
            </Link>

            <div className="flex justify-center w-full mt-4">
              <Link
                to="/login"
                className="text-center font-bold text-[16px] text-[#1F64BF] underline mb-2"
                style={{ width: "118px", height: "19px" }}
              >
                Voltar ao login
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
