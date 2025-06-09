import { useState } from "react";

export function Faq() {
  const perguntas: string[] = [
    "O CodeCraft é gratuito?",
    "O conteúdo é gravado ou ao vivo?",
    "Preciso de experiência para começar?",
    "Como as empresas podem usar o CodeCraft?",
    "Recebo certificado ao finalizar uma trilha?",
  ];

  const respostas: string[] = [
    "Sim, o CodeCraft é totalmente gratuito para todos os usuários.",
    "O conteúdo é majoritariamente gravado, com sessões ao vivo em eventos especiais.",
    "Não! O conteúdo é pensado para iniciantes, sem exigir experiência prévia.",
    "Empresas podem usar o CodeCraft como plataforma de treinamento e recrutamento.",
    "Sim, ao concluir uma trilha você recebe um certificado digital.",
  ];

  const [aberta, setAberta] = useState<number | null>(null);

  const toggle = (index: number) => {
    setAberta((prev) => (prev === index ? null : index));
  };

  return (
    <section className="mt-20" data-testid="app-faq">
      <div className="flex flex-col items-center px-4 py-12">
        <h2 className="text-heading-3 md:text-heading-2 font-mono font-extrabold mb-10 text-center">
          Perguntas Frequentes
        </h2>
        <div className="w-full max-w-xl space-y-4">
          {perguntas.map((pergunta, index) => (
            <div key={index} className="w-full">
              <button
                className="w-full flex justify-between items-center px-5 py-3 rounded-md text-white font-inter text-normal md:text-medium btn-gradient hover:opacity-90 transition cursor-pointer"
                onClick={() => toggle(index)}
              >
                <span>{pergunta}</span>
                <span
                  className={`inline-block transition-transform duration-300 ${
                    aberta === index ? "rotate-90" : ""
                  }`}
                  style={{
                    width: 0,
                    height: 0,
                    borderTop: "6px solid transparent",
                    borderBottom: "6px solid transparent",
                    borderLeft: "10px solid white",
                  }}
                ></span>
              </button>

              <div
                data-testid={`resposta-${index}`}
                className={`overflow-hidden transition-all duration-300 ${
                  aberta === index
                    ? "max-h-40 opacity-100 mt-2"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="bg-[#39BFA733] text-black font-inter text-normal md:text-medium p-4 rounded-md">
                  {respostas[index]}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
