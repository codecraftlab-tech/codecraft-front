import { FeedbackCard } from "../Feedbackcard/FeedbackCard"; 
import Profissional from "../../../assets/icons/Profissional_ICON.svg";

export function FeedbackPage() {
  return (
    <section
      data-testid="app-feedbackpage"
      className="min-h-screen text-white pb-4 overflow-hidden"
      style={{ backgroundColor: "#F8F8F88F" }}
    >
      <div className="flex flex-col items-center gap-36 pt-24">
        <p className="w-[864px] h-[63px] text-[48px] block text-center font-semibold text-black --font-mono">
          Feedback e Empresas Parceiras
        </p>

        <div className="flex flex-nowrap gap-6 px-8 overflow-x-auto">
          <FeedbackCard
            withShadow
            image={Profissional}
            name="Zeca"
            description="O CodeCraft revolucionou meu aprendizado! A gamificação me manteve engajado o tempo todo."
            className="w-[417px] h-[358px]" // Card com sombra
          />
          <FeedbackCard
            image={Profissional}
            name="Marcus Tavares"
            description="Encontrei no CodeCraft a possibilidade de capacitar aqueles que procuram emprego na minha plataforma!"
            className="w-[417px] h-[385px]" // Card sem sombra
          />
          <FeedbackCard
            withShadow
            image={Profissional}
            name="Maísa"
            description="Minha empresa encontrou no CodeCraft uma solução eficiente para treinar novos desenvolvedores"
            className="w-[417px] h-[358px]" // Card com sombra
          />
          <FeedbackCard
            image={Profissional}
            name="Gil"
            description="Nossos estagiários se beneficiaram muito com os conteúdos práticos!"
            className="w-[417px] h-[385px]" // Card sem sombra
          />
          <FeedbackCard
            withShadow
            image={Profissional}
            name="Rafael Costa"
            description="Didática excelente e muito conteúdo atualizado, parabéns à equipe!"
            className="w-[417px] h-[358px]" // Card com sombra
          />
          <FeedbackCard
            image={Profissional}
            name="Juliana Martins"
            description="O suporte da plataforma nos impressionou desde o início."
            className="w-[417px] h-[385px]" // Card sem sombra
          />
          <FeedbackCard
            withShadow
            image={Profissional}
            name="Eduardo Pereira"
            description="Recomendamos o CodeCraft para qualquer empresa que busca inovação."
            className="w-[417px] h-[358px]" // Card com sombra
          />
        </div>
      </div>
    </section>
  );
}
