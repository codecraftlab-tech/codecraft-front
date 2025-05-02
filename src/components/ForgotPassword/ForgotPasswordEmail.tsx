import { useState } from "react";
import logo from "@/assets/icons/Camaleão_Logo_SVG.svg";

export function ForgotPasswordEmail() {
  const [input1, setInput1] = useState("");

  const handleSubmit = () => {
    // Lógica do envio (personalize conforme necessário)
    console.log("Submit", input1);
  };

  return (
    <section className="flex justify-center items-center w-screen h-screen ">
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

        {/* Conteúdo à direita */}
        <div className="flex flex-col justify-center items-center gap-4 w-full">
          {/* Primeiro Texto */}
          <p
            className="text-[20px] text-center text-black --font-mono font-bold"
            style={{ width: "228px", height: "26px" }}
          >
            Esqueceu sua senha?
          </p>

          {/* Segundo Texto */}
          <p
            className="text-[14px] text-[#353535] text-center --font-inter mt-2"
            style={{ width: "395px", height: "34px" }}
          >
            Informe o e-mail associado à sua matrícula e enviaremos as instruções para você criar uma nova senha de acesso.
          </p>

          {/* Campo de Entrada */}
          <input
            type="email"
            placeholder="Digite seu e-mail"
            value={input1}
            onChange={(e) => setInput1(e.target.value)}
            className="w-[515px] h-[73px] mt-4 p-4 border-[1px] border-gray-300 rounded-[16px] focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Botão */}
          <button
            onClick={handleSubmit}
            className="btn btn-gradient font-mono text-large w-[361px] h-[55px] mt-4"
          >
            Redefinir senha
          </button>

          {/* Texto abaixo do botão */}
          <div className="flex justify-center w-full mt-4">
            <p
              className="text-center --font-inter font-bold text-[16px] text-[#1F64BF] underline mb-4"
              style={{ width: "118px", height: "19px" }}
            >
              Voltar ao login
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
