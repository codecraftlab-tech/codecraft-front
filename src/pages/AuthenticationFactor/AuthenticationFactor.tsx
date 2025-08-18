import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import logo from "@/assets/icons/Camaleão_Logo_SVG.svg";
import { Header } from "@/components/common/Header";
import { useForm } from "react-hook-form";
import { codeAuthSchema } from "@/schemas/codeAuthSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { CodeAuth } from "@/interfaces/CodeAuth";
import { useAuthCode } from "@/hooks/useAuthCode";

export function AuthenticationFactor() {
  const [trustedDevice, setTrustedDevice] = useState(false);
  const { verifyCode, isButtonDisabled, countdown, setCountdown, setIsButtonDisabled } = useAuthCode();
  const [searchParams] = useSearchParams();
  const origin = searchParams.get("origin");

  const {
    handleSubmit,
    watch,
    formState: { errors, isValid, isSubmitting },
    setValue,
  } = useForm<CodeAuth>({
    resolver: yupResolver(codeAuthSchema),
    mode: "onChange",
    defaultValues: { code: "" },
  });
  const codeValue = watch("code");

  useEffect(() => {
    if (codeValue.length < 6) return;
  }, [codeValue]);

  const handleDigitChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;

    const newCodeArr = codeValue.padEnd(6, " ").split("");
    newCodeArr[index] = value;
    const newCode = newCodeArr.join("").replace(/\s/g, "");
    setValue("code", newCode, { shouldValidate: true });

    if (value !== "" && index < 5) {
      const nextInput = document.getElementById(`code-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace") {
      const newCodeArr = codeValue.padEnd(6, " ").split("");

      if (codeValue[index]) {
        newCodeArr[index] = " ";
        setValue("code", newCodeArr.join("").replace(/\s/g, ""), { shouldValidate: true });
      } else if (index > 0) {
        newCodeArr[index - 1] = " ";
        setValue("code", newCodeArr.join("").replace(/\s/g, ""), { shouldValidate: true });

        const prevInput = document.getElementById(`code-${index - 1}`) as HTMLInputElement;
        prevInput?.focus();
      }
    }
  };

  const onSubmit = async (data: CodeAuth) => {
    await verifyCode({ ...data, isTrusted: trustedDevice }, origin);
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    } else if (isButtonDisabled) {
      setIsButtonDisabled(false);
    }
    return () => clearTimeout(timer);
  }, [countdown, isButtonDisabled]);

  const codeDigits = codeValue.padEnd(6, " ").split("");

  useEffect(() => {
    const firstInput = document.getElementById("code-0") as HTMLInputElement;
    firstInput?.focus();
  }, []);

  return (
    <>
      <Header />
      <section className="flex justify-center items-center w-full min-h-screen overflow-hidden">
        <div className="bg-[#F5F7FA] shadow-lg rounded-[25px] p-6 flex flex-col justify-center items-center w-[613px] h-[540px]" style={{ boxShadow: "#1D20261A 0px 8px 32px" }}>
          <div className="relative group ml-auto">
            <div className="w-[25px] h-[25px] rounded-full border-2 border-gray-300 bg-[#DEE3EA] flex justify-center items-center">
              <span className="text-[20px] font-bold text-[#353535]">?</span>
            </div>
            <div className="-font-inter absolute right-0 mt-2 w-[170px] h-[100px] p-2 bg-[#E9EDF2] rounded-[5px] shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10 text-[12px] text-[#353535] leading-[16px]">A autenticação de dois fatores protege sua conta pedindo um código extra além da senha, garantindo mais segurança no acesso.</div>
          </div>
          <img src={logo} alt="Logo" className="w-[139px] h-[129px] object-contain" />
          <div className="flex flex-col justify-center items-center gap-4 w-full">
            <p className="text-[20px] text-center text-black -font-mono font-bold">Autenticação de dois fatores</p>
            <p className="text-[14px] text-[#353535] text-center -font-inter mt-2 w-[443px] h-[34px]">Insira o código de 6 dígitos enviado para seu e-mail cadastrado.</p>
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col justify-center gap-2 mt-2">
              <div className="flex gap-2">
                {codeDigits.map((digit, index) => (
                  <input key={index} id={`code-${index}`} type="text" inputMode="numeric" maxLength={1} value={digit === " " ? "" : digit} onChange={(e) => handleDigitChange(index, e.target.value)} onKeyDown={(e) => handleKeyDown(e, index)} className={`w-[65px] h-[73px] text-center text-[24px] border border-gray-300 rounded-[16px] bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.code ? "border-red-500" : ""}`} />
                ))}
              </div>
              <div className="flex justify-center items-center">
                <button type="submit" disabled={isButtonDisabled || !isValid || isSubmitting} className="btn btn-gradient font-mono text-large w-[361px] h-[55px]">
                  <span className={isButtonDisabled ? "opacity-50" : ""} style={isButtonDisabled ? { filter: "blur(0.5px)" } : {}}>
                    Verificar código
                  </span>
                </button>
              </div>
            </form>
            {errors.code && <p className="text-red-600 text-center text-sm font-inter">{errors.code.message}</p>}
            <div className="relative group flex items-center mt-2 cursor-pointer">
              <input type="checkbox" id="trustedDevice" checked={trustedDevice} onChange={() => setTrustedDevice(!trustedDevice)} className="hidden" />
              <label htmlFor="trustedDevice" className="flex items-center cursor-pointer">
                <div className="w-[25px] h-[25px] rounded-full border-2 border-gray-300 bg-white flex items-center justify-center" aria-checked={trustedDevice} role="checkbox">
                  {trustedDevice && (
                    <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <span className="text-[14px] text-[#353535] ml-3 text-left -font-inter">Este é um dispositivo confiável</span>
              </label>
              <div className="-font-inter absolute left-0 -bottom-[110px] w-[170px] h-[100px] p-2 bg-[#E9EDF2] rounded-[5px] shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10 text-[12px] text-[#353535] leading-[16px]">Marcando esta opção, você não precisará inserir o código neste dispositivo nas próximas vezes. Não use em dispositivos públicos.</div>
            </div>
            <div className="flex justify-center items-center w-full mt-2">
              <Link to="/NewPassword">
                <p className="text-center --font-inter font-bold text-[16px] text-[#1F64BF] underline mb-4 cursor-pointer">Problemas Para Receber?</p>
              </Link>
              {isButtonDisabled && <span className="ml-2 text-[#F97316] font-mono text-[14px] mb-4">{countdown}s</span>}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
