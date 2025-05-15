export function Faq() {
  const perguntas: string[] = [
    "O CodeCraft é gratuito?",
    "O conteúdo é gravado ou ao vivo?",
    "Preciso de experiência para começar?",
    "Como as empresas podem usar o CodeCraft?",
    "Recebo certificado ao finalizar uma trilha?",
  ];

  return (
    <section className="mt-20" data-testid="app-faq">
      <div className="flex flex-col items-center px-4 py-12">
        <h2 className="text-heading-3 md:text-heading-2 font-mono font-extrabold mb-10 text-center">
          Perguntas Frequentes
        </h2>
        <div className="w-full max-w-xl space-y-4">
          {perguntas.map((pergunta, index) => (
            <button
              key={index}
              className="w-full flex justify-between items-center px-5 py-3 rounded-md text-white font-inter text-normal md:text-medium btn-gradient hover:opacity-90 transition"
            >
              <span>{pergunta}</span>
              <span
                className="inline-block cursor-pointer"
                style={{
                  width: 0,
                  height: 0,
                  borderTop: "6px solid transparent",
                  borderBottom: "6px solid transparent",
                  borderLeft: "10px solid white",
                }}
              ></span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
