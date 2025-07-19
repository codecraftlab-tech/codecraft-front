import { Button } from "@/components/common/Button";
import mascote from "../../../assets/images/MASCOTE.png";
import { Link } from 'react-router-dom';

export function WelcomeBanner() {
  return (
    <>
      <section
        data-testid="app-welcomebanner"
        className="flex justify-center items-center px-4 gap-32 pt-17 pb-40"
      >
        <div className="flex flex-col w-10/12 md:w-4/11 pl-4 space-y-[18px] gap-2">
          <h1
            style={{ lineHeight: "initial" }}
            className="text-heading-3 md:text-heading-2 font-extrabold font-mono"
          >
            Aprenda a Programar no Seu Ritmo com Trilhas Personalizadas
          </h1>
          <p className="text-heading-6 md:text-heading-5 font-inter pb-2">
            Desenvolva habilidades reais com trilhas adaptativas, desafios
            interativos e mentoria especializada.
          </p>
          <Link to="/signup" className="mt-4">
            <Button
              btn="btn"
              btnType="btn-gradient"
              font="font-mono"
              text="text-large"
            >
              Experimente gratuitamente
            </Button>
          </Link>
        </div>

        <div className="hidden md:flex">
          <img className="w-123" src={mascote} alt="Imagem do mascote" />
        </div>
      </section>
    </>
  );
}
