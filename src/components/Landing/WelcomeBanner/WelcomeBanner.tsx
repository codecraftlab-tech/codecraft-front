import mascote from "../../../assets/images/MASCOTE.png";

export function WelcomeBanner() {
  return (
    <>
      <section data-testid="app-welcomebanner" className="flex justify-center items-center px-4 gap-20 py-15 h-screen">
        <div className="flex flex-col gap-4 w-10/12 md:w-4/12">
          <h1 className="text-heading-3 md:text-heading-2 font-bold font-mono">
            Aprenda a Programar no Seu Ritmo com Trilhas Personalizadas
          </h1>
          <p className="text-heading-6 md:text-heading-5 font-inter pb-2">
            Desenvolva habilidades reais com trilhas adaptativas, desafios
            interativos e mentoria especializada.
          </p>
          <div>
            <button className="btn btn-gradient font-mono text-large">
              Experimente gratuitamente
            </button>
          </div>
        </div>

        <div className="hidden md:flex">
          <img className="w-123" src={mascote} alt="Imagem do mascote" />
        </div>
      </section>
    </>
  );
}
