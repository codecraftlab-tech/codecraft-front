import { FeedBackCard } from "../FeedBackCard";
import Profissional from "../../../assets/icons/Profissional_ICON.svg";

const feedbackData = [
  {
    withShadow: true,
    image: Profissional,
    name: "Zeca",
    description:
      "O CodeCraft revolucionou meu aprendizado! A gamificação me manteve engajado o tempo todo.",
  },
  {
    image: Profissional,
    name: "Marcus Tavares",
    description:
      "Encontrei no CodeCraft a possibilidade de capacitar aqueles que procuram emprego na minha plataforma!",
  },
  {
    withShadow: true,
    image: Profissional,
    name: "Maísa",
    description:
      "Minha empresa encontrou no CodeCraft uma solução eficiente para treinar novos desenvolvedores",
  },
  {
    image: Profissional,
    name: "Gil",
    description:
      "Nossos estagiários se beneficiaram muito com os conteúdos práticos!",
  },
  {
    withShadow: true,
    image: Profissional,
    name: "Rafael Costa",
    description:
      "Didática excelente e muito conteúdo atualizado, parabéns à equipe!",
  },
  {
    image: Profissional,
    name: "Juliana Martins",
    description: "O suporte da plataforma nos impressionou desde o início.",
  },
  {
    withShadow: true,
    image: Profissional,
    name: "Eduardo Pereira",
    description:
      "Recomendamos o CodeCraft para qualquer empresa que busca inovação.",
  },
];

export function FeedBack() {
  return (
    <section
      data-testid="app-feedback"
      className="text-white overflow-hidden pb-40"
      style={{ backgroundColor: "#F8F8F88F" }}
    >
      <div className="flex flex-col items-center gap-20 pt-24">
        <h2 className="text-[48px] block text-center font-extrabold text-black font-mono">
          Feedback e Empresas Parceiras
        </h2>

        <div className="flex flex-nowrap gap-6">
          {feedbackData.map((feedback, index) => (
            <FeedBackCard
              key={index}
              image={feedback.image}
              name={feedback.name}
              description={feedback.description}
              withShadow={feedback.withShadow}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
