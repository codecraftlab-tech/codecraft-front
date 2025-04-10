import { FeedbackCard } from "../Feedbackcard/FeedbackCard";
import Estudante from "../../../assets/icons/Estudante_ICON.svg";

export function FeedbackPage() {
  return (
    <section
      data-testid="app-tracks"
      className="min-h-screen text-white pb-4"
      style={{ backgroundColor: "#F8F8F88F" }}
    >
      <div className="flex flex-col items-center gap-36 pt-24">
        <p className="w-[864px] h-[63px] text-[48px] block text-center font-semibold text-black font-mono">
          Feedback e Empresas Parceiras
        </p>

        <div className="flex flex-nowrap gap-6 px-8 overflow-x-auto">
          <FeedbackCard withShadow
            image={Estudante}
            name="João da Silva"
            description="O CodeCraft me ajudou a dominar programação de forma prática e eficiente!"
          />
          <FeedbackCard
            image={Estudante}
            name="Maria Souza"
            description="Excelente ferramenta para treinar nossa equipe técnica com eficiência."
          />
          <FeedbackCard withShadow
            image={Estudante}
            name="Carlos Lima"
            description="A plataforma do CodeCraft foi um divisor de águas no nosso aprendizado!"
          />
          <FeedbackCard
            image={Estudante}
            name="Fernanda Dias"
            description="Nossos estagiários se beneficiaram muito com os conteúdos práticos!"
          />
          <FeedbackCard withShadow
            image={Estudante}
            name="Rafael Costa"
            description="Didática excelente e muito conteúdo atualizado, parabéns à equipe!"
          />
          <FeedbackCard
            image={Estudante}
            name="Juliana Martins"
            description="O suporte da plataforma nos impressionou desde o início."
          />
          <FeedbackCard withShadow
            image={Estudante}
            name="Eduardo Pereira"
            description="Recomendamos o CodeCraft para qualquer empresa que busca inovação."
          />
        </div>
      </div>
    </section>
  );
}
