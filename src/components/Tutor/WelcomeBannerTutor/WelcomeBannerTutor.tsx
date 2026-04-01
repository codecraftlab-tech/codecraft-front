import { Button } from "@/components/common/Button";
import mascote from "../../../assets/images/MASCOTE.png";
import instructor from "../../../assets/images/instructor.png";
import { Link } from 'react-router-dom';


export function WelcomeBannerTutor() {
  return (
    <>
      <section
        data-testid="app-welcomebanner-tutor"
        className="flex justify-center items-center px-4 gap-32 pt-17 pb-40"
      >
        <div className="flex flex-col w-11/12 md:w-6/12 pl-4 space-y-[18px] gap-2">
          <h1
            style={{ lineHeight: "initial" }}
            className="text-heading-3 md:text-heading-2 font-extrabold font-mono"
          >
            Seja mentor da próxima <br />
            geração de programadores
          </h1>
          <p className="text-heading-6 md:text-heading-5 font-inter pb-2">
            No CodeCraft, você pode criar trilhas de aprendizado, <br />
            orientar alunos em seus desafios e transformar sua <br />
            experiência em impacto real!
          </p>
          <Link to="/signup" className="mt-4">
            <Button
              btn="btn"
              btnType="btn-gradient"
              font="font-mono"
              text="text-large"
            >
              Quero ser Tutor
            </Button>
          </Link>
        </div>

        <div className="hidden md:flex relative">
          <img className="w-80 transform -translate-x-[45%]"  src={mascote} alt="Imagem do mascote" />
          <img
            className="w-48 absolute bottom-[-80px] left-1/2 transform -translate-x-[195%]"
            src={instructor}
            alt="Imagem do instrutor"
          />
        </div>
      </section>

      {/* Instanciando o CallToActionTutor */}
    </>
  );
}
