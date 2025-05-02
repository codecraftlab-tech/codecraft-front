import INSTRUTOR_1 from "@/assets/images/INSTRUTOR_1.png";
import INSTRUTOR_2 from "@/assets/images/INSTRUTOR_2.png";
import INSTRUTOR_3 from "@/assets/images/INSTRUTOR_3.png";
import CHECK from "@/assets/icons/CHECK.png";
import { TutorCard } from "../Tutorcard/TutorCard";

export function BecomeTutor() {
  return (
    <section
      data-testid="app-becometutor"
      className="flex flex-col lg:flex-row items-center justify-center px-6 py-12 max-w-7xl mx-auto h-screen gap-8"
    >
      <div className="w-full lg:w-1/2 flex flex-col items-start gap-8">
        <div>
          <h1 className="text-heading-3 md:text-heading-2 --font-mono font-bold mb-6 text-[#353535]">
            Seja um tutor
          </h1>
          <p className="font-inter text-[#353535] text-medium md:text-large text-2xl">
            Transforme sua experiência em conhecimento!
          </p>
          <p className="font-inter text-[#353535] text-medium md:text-large text-2xl">
            No CodeCraft você pode:
          </p>
        </div>

        <div className="w-[556px] h-[299px] rounded-[25px] bg-[#39BFA733] shadow-2xl p-6 flex flex-col justify-center gap-6">
          <div className="flex items-center gap-4 py-1">
            <img src={CHECK} alt="Check" className="w-6 h-6" />
            <p className="--font-mono font-bold text-2xl text-black">
              Criar e gerenciar trilhas de aprendizado
            </p>
          </div>
          <div className="flex items-center gap-4 py-1">
            <img src={CHECK} alt="Check" className="w-6 h-6" />
            <p className="--font-mono font-bold text-2xl text-black">
              Acompanhar o progresso dos alunos
            </p>
          </div>
          <div className="flex items-center gap-4 py-1">
            <img src={CHECK} alt="Check" className="w-6 h-6" />
            <p className="--font-mono font-bold text-2xl text-black">
              Ganhar renda extra compartilhando seu conhecimento
            </p>
          </div>
        </div>

        <div>
          <button className="btn btn-gradient --font-mono text-large w-[324px] h-[55px]">
            Seja um tutor
          </button>
        </div>
      </div>
      
      <div className="w-full lg:w-1/2 flex flex-row justify-center items-start gap-10">
        <div className="flex flex-col gap-6">
          <TutorCard
            foto={INSTRUTOR_1}
            nome="Marcus Tavares"
            cargo="Desenvolvedor Senior"
            avaliacao={4.9}
            estudantes={1200}
          />
          <TutorCard
            foto={INSTRUTOR_3}
            nome="Darrell Stewart"
            cargo="Designer de produtos digitais"
            avaliacao={5.0}
            estudantes={1340}
          />
        </div>

        <div className="mt-44 ml-8">
          <TutorCard
            foto={INSTRUTOR_2}
            nome="Jane Cooper"
            cargo="Especialista em UI/UX"
            avaliacao={4.8}
            estudantes={980}
          />
        </div>
      </div>
    </section>
  );
}
