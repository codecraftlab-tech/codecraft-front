import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "@/assets/icons/Camaleão_Logo_SVG.svg";
import { Header } from "@/components/common/Header";

export function AutenticationFactor() {
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [trustedDevice, setTrustedDevice] = useState(false);

  const handleChange = (index: number, value: string) => {
    if (/^\d?$/.test(value)) {
      const newCode = [...code];
      newCode[index] = value;
      setCode(newCode);

      const nextInput = document.getElementById(`code-${index + 1}`);
      if (value !== "" && nextInput) {
        nextInput.focus();
      }
    }
  };

  const handleSubmit = () => {
    const fullCode = code.join("");
    const allFilled = code.every((digit) => digit !== "");

    if (allFilled) {
      console.log("Código inserido:", fullCode);
      setCode(["", "", "", "", "", ""]);
      setIsButtonDisabled(true);
      setCountdown(30);
    }
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    } else if (isButtonDisabled) {
      setIsButtonDisabled(false);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  return (
    <>
      <Header />
      <section className="flex justify-center items-center w-full min-h-screen overflow-hidden">
        <div
          className="bg-[#F5F7FA] shadow-lg rounded-[25px] p-6 flex flex-col justify-center items-center w-[613px] h-[540px]"
          style={{ boxShadow: "#1D20261A 0px 8px 32px" }}
        >
          <div className="relative group ml-auto">
            <div className="w-[25px] h-[25px] rounded-full border-2 border-gray-300 bg-[#DEE3EA] flex justify-center items-center">
              <span className="text-[20px] font-bold text-[#353535]">?</span>
            </div>
            <div className="-font-inter absolute right-0 mt-2 w-[170px] h-[100px] p-2 bg-[#E9EDF2] rounded-[5px] shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10 text-[12px] text-[#353535] leading-[16px]">
              A autenticação de dois fatores protege sua conta pedindo um código extra além da senha, garantindo mais segurança no acesso.
            </div>
          </div>

          <img
            src={logo}
            alt="Logo"
            className="w-[139px] h-[129px] object-contain"
          />

          <div className="flex flex-col justify-center items-center gap-4 w-full">
            <p className="text-[20px] text-center text-black -font-mono font-bold">
              Autenticação de dois fatores
            </p>

            <p className="text-[14px] text-[#353535] text-center -font-inter mt-2 w-[443px] h-[34px]">
              Insira o código de 6 dígitos enviado para seu e-mail cadastrado: ****@gmail.com
            </p>

            <div className="flex justify-center gap-2 mt-2">
              {code.map((digit, index) => (
                <input
                  key={index}
                  id={`code-${index}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  className="w-[65px] h-[73px] text-center text-[24px] border border-gray-300 rounded-[16px] bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ))}
            </div>

            <div className="relative group flex items-center mt-2 cursor-pointer" onClick={() => setTrustedDevice(!trustedDevice)}>
              <div className="w-[25px] h-[25px] rounded-full border-2 border-gray-300 bg-white flex items-center justify-center">
                {trustedDevice && (
                  <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <p className="text-[14px] text-[#353535] ml-3 text-left -font-inter">
                Este é um dispositivo confiável
              </p>
              <div className=" -font-inter absolute left-0 -bottom-[110px] w-[170px] h-[100px] p-2 bg-[#E9EDF2] rounded-[5px] shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10 text-[12px] text-[#353535] leading-[16px]">
                Marcando esta opção, você não precisará inserir o código neste dispositivo nas próximas vezes. Não use em dispositivos públicos.
              </div>
            </div>

            <button
              onClick={handleSubmit}
              disabled={isButtonDisabled}
              className="btn btn-gradient font-mono text-large w-[361px] h-[55px]"
            >
              <span
                className={isButtonDisabled ? "opacity-50" : ""}
                style={isButtonDisabled ? { filter: "blur(0.5px)" } : {}}
              >
                Verificar código
              </span>
            </button>

            <div className="flex justify-center items-center w-full">
              <Link to="/NewPassword">
                <p className="text-center --font-inter font-bold text-[16px] text-[#1F64BF] underline mb-4 cursor-pointer">
                  Problemas Para Receber?
                </p>
              </Link>
              {isButtonDisabled && (
                <span className="ml-2 text-[#F97316] font-mono text-[14px] mb-4">
                  {countdown}s
                </span>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
