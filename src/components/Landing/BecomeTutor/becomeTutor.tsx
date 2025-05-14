import tutores from "@/assets/images/IMG_TUTORES.png";
import CHECK from "@/assets/icons/CHECK.png";
import { Button } from "@/components/common/Button";

export function BecomeTutor() {
  return (
    <section
      data-testid="app-becometutor"
      className="flex flex-col lg:flex-row items-center justify-center px-6 py-12 gap-20"
    >
      <div className="lg:w-1/3 flex flex-col items-start gap-6">
        <div>
          <h1 className="text-heading-3 md:text-heading-2 font-mono font-extrabold mb-6 text-[#353535]">
            Seja um Tutor
          </h1>
          <p className="font-inter text-[#353535] text-medium md:text-large text-2xl">
            Transforme sua experiência em conhecimento!
          </p>
          <p className="font-inter text-[#353535] text-medium md:text-large text-2xl">
            No CodeCraft, você pode:
          </p>
        </div>

        <div className="rounded-[25px] bg-[#39BFA733] shadow-xl p-6 flex flex-col gap-6">
          <div className="flex items-center gap-4 py-1">
            <img src={CHECK} alt="Check" className="w-6 h-6" />
            <p className="font-mono font-bold text-2xl text-black">
              Criar e gerenciar trilhas de aprendizado
            </p>
          </div>
          <div className="flex items-center gap-4 py-1">
            <img src={CHECK} alt="Check" className="w-6 h-6" />
            <p className="font-mono font-bold text-2xl text-black">
              Acompanhar o progresso dos alunos
            </p>
          </div>
          <div className="flex items-center gap-4 py-1">
            <img src={CHECK} alt="Check" className="w-6 h-6" />
            <p className="font-mono font-bold text-2xl text-black">
              Ganhar renda extra compartilhando seu conhecimento
            </p>
          </div>
        </div>

        <div>
          <Button
            btn="btn"
            btnType="btn-gradient"
            font="font-mono"
            text="text-large"
          >
            Seja um Tutor
          </Button>
        </div>
      </div>

      <div className="flex flex-row items-center gap-10">
        <img src={tutores} alt="tutores" />
      </div>
    </section>
  );
}
