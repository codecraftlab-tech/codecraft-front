import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "@/assets/icons/Camaleão_Logo_SVG.svg";
import { Header } from "@/components/common/Header";

export function ForgotPasswordEmail() {
  const [input1, setInput1] = useState("");

  const handleSubmit = () => {
    // Lógica do envio (personalize conforme necessário)
    console.log("Submit", input1);
  };

  return (
    <>
      {/* ✅ Header como primeiro elemento da página */}
      <Header />

      <section className="flex justify-center items-center w-screen h-screen">
        <div
          className="bg-[#F5F7FA] shadow-lg rounded-[25px] w-[613px] h-[488px] p-6 flex flex-col justify-center items-center"
          style={{ boxShadow: "#1D20261A 0px 8px 32px" }}
        >
          {/* Imagem */}
          <img
            src={logo}
            alt="Imagem do Card"
            className="w-[139px] h-[129px] object-contain"
          />

          {/* Conteúdo */}
          <div className="flex flex-col justify-center items-center gap-4 w-full">
            <p className="text-[20px] text-center text-black --font-mono font-bold">
              Esqueceu sua senha?
            </p>

            <p className="text-[14px] text-[#353535] text-center --font-inter mt-2 w-[395px] h-[34px]">
              Informe o e-mail associado à sua matrícula e enviaremos as instruções para você criar uma nova senha de acesso.
            </p>

            <input
              type="email"
              placeholder="Digite seu e-mail"
              value={input1}
              onChange={(e) => setInput1(e.target.value)}
              className="w-[515px] h-[73px] mt-4 p-4 border-[1px] border-gray-300 rounded-[16px] focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Botão com Link */}
            <Link to="/forgotpassword" className="w-full flex justify-center">
              <button
                onClick={handleSubmit}
                className="btn btn-gradient font-mono text-large w-[361px] h-[55px] mt-4"
              >
                Redefinir senha
              </button>
            </Link>

            {/* Texto abaixo do botão com Link */}
            <div className="flex justify-center w-full mt-4">
              <Link to="/login">
                <p className="text-center --font-inter font-bold text-[16px] text-[#1F64BF] underline mb-4 cursor-pointer">
                  Voltar ao login
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
