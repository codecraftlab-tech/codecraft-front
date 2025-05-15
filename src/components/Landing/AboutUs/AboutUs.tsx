import groupPhoto from "@/assets/images/equipe-codecraft.png"; // ajuste para o nome real da imagem
import leftArrow from "@/assets/icons/PASSA-ESQUERDA.svg";
import rightArrow from "@/assets/icons/PASSA-DIREITA.svg";

export function AboutUs() {
  return (
    <section
      data-testid="app-aboutus"
      className="flex flex-col lg:flex-row items-center justify-center gap-25 pt-10 pb-39"
    >
      <div className="flex flex-col items-center mt-34">
        <img
          src={groupPhoto}
          alt="Equipe CodeCraft"
          className="rounded-xl shadow-lg max-w-full h-auto"
        />
        <div className="flex gap-4 mt-9">
          <button>
            <img
              src={leftArrow}
              alt="Seta Esquerda"
              className="w-12 cursor-pointer"
            />
          </button>
          <button>
            <img
              src={rightArrow}
              alt="Seta Direita"
              className="w-12 cursor-pointer"
            />
          </button>
        </div>
      </div>

      <div className="w-full lg:w-2/7 text-center md:text-left mt-10">
        <h2 className="text-heading-3 md:text-heading-2 font-mono font-extrabold mb-6">
          Quem Somos?
        </h2>
        <p className="font-inter text-heading-6 md:text-heading-5 mb-6 text-[var(--color-gray-dark)]">
          O CodeCraft nasceu na Residência ResTIC 36 – CEPEDI e SOFTEX,
          idealizado por uma equipe formada na primeira fase do programa.
        </p>
        <p className="font-inter text-heading-6 md:text-heading-5 mb-6 text-[var(--color-gray-dark)]">
          Durante o Hackathon, evoluímos da 15ª para a 6ª posição, conquistando
          reconhecimento e recebendo uma proposta de investimento.
        </p>
        <p className="font-inter text-heading-6 md:text-heading-5 mb-6 text-[var(--color-gray-dark)]">
          Agora, na segunda fase da residência, novos membros se uniram à equipe
          para impulsionar o desenvolvimento da plataforma.
        </p>
        <p className="font-inter text-heading-6 md:text-heading-5 text-[var(--color-gray-dark)]">
          Seguimos inovando para transformar o ensino de programação por meio da
          gamificação, inteligência artificial e aprendizado personalizado.
        </p>
      </div>
    </section>
  );
}
