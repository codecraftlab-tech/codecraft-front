import { useState } from "react";
import { Link } from "react-router-dom"; // ✅ IMPORTAÇÃO DO LINK
import logo from "@/assets/icons/Camaleão_Logo_SVG.svg";
import { Header } from "@/components/common/Header";

export function ForgotPassword() {
  const [input1, setInput1] = useState("");

  const handleSubmit = () => {
    console.log("Submit", input1);
  };

  return (
    <>
      <Header />
      <section className="flex justify-center items-center px-4 py-15 w-screen h-screen">
        <div
          className="bg-[#F5F7FA] shadow-lg rounded-[25px] w-[613px] h-[358px] p-6 flex justify-between items-center"
          style={{ boxShadow: "#1D20261A 0px 8px 32px" }}
        >
          {/* Imagem à esquerda */}
          <div className="flex-shrink-0 h-full">
            <img
              src={logo}
              alt="Imagem do Card"
              className="w-[139.65px] h-[129.36px] object-contain"
            />
          </div>

          {/* Conteúdo à direita */}
          <div className="flex flex-col justify-center items-start gap-4">
            <p
              className="text-[20px] text-black font-bold --font-mono"
              style={{ width: "228px", height: "26px" }}
            >
              Esqueceu sua senha?
            </p>

            <p
              className="text-[14px] --font-inter text-[#353535] mt-2"
              style={{ width: "276px", height: "17px" }}
            >
              Insira seu e-mail para redefinir sua senha:
            </p>

            <input
              type="email"
              placeholder="Digite seu e-mail"
              value={input1}
              onChange={(e) => setInput1(e.target.value)}
              className="w-[361px] h-[73px] mt-4 p-4 border-[1px] border-gray-300 rounded-[16px] focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* ✅ Botão com Link para /newpassword */}
            <Link to="/newpassword" className="w-full flex justify-center">
              <button
                onClick={handleSubmit}
                className="btn btn-gradient font-mono text-large w-[361px] h-[55px] mt-4"
              >
                Redefinir senha
              </button>
            </Link>

            {/* ✅ Texto com Link para /login */}
            <div className="flex justify-center w-full mt-4">
              <Link to="/login">
                <p
                  className="text-center --font-inter font-bold text-[16px] text-[#1F64BF] underline cursor-pointer"
                  style={{ width: "118px", height: "19px" }}
                >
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
