import { Link } from "react-router-dom";
import camaleaoLogo from '../../../assets/icons/LOGO_SVG.svg';
import facebookIcon from '../../../assets/icons/facebook.png';
import instagramIcon from '../../../assets/icons/instagram.png';
import linkedinIcon from '../../../assets/icons/linkedin.png';
import twitterIcon from '../../../assets/icons/twitter.png';
import youtubeIcon from '../../../assets/icons/youtube.png';
import appstoreImg from '../../../assets/icons/DOWNLOAD_ICON_PNG.png';
import playstoreImg from '../../../assets/icons/DOWNLOAD_ICON_2_PNG.png';

export function Footer() {
  return (
    <>
      <section
        data-testid="app-footer"
        className="flex flex-col lg:flex-row items-center justify-center px-6 py-24 max-w-fit mx-auto gap-18"
      >
        <div className="w-full lg:w-1/2 flex flex-col items-center mt-14">
          <div className="flex items-center gap-4 mr-28 mb-4">
            <img src={camaleaoLogo} alt="Logo CodeCraft" />
          </div>

          <p className="mb-4 --font-inter text-[#8C94A3] whitespace-nowrap">
            A maior plataforma adaptativa para ensino de programação!
          </p>

          <div className="flex gap-2 mr-36">
            <img src={facebookIcon} alt="Facebook" className="w-10 h-10" />
            <img src={instagramIcon} alt="Instagram" className="w-10 h-10" />
            <img src={linkedinIcon} alt="LinkedIn" className="w-10 h-10" />
            <img src={twitterIcon} alt="Twitter" className="w-10 h-10" />
            <img src={youtubeIcon} alt="YouTube" className="w-10 h-10" />
          </div>
        </div>

        <div className="w-full lg:w-1/2 text-center md:text-left mt-10">
          <p className="text-base font-bold --font-mono mb-4">MAIS ACESSADOS</p>
          <ul className="text-sm space-y-2">
            {["Desenvolvimento", "HTML", "Java", "CSS"].map((item, i) => (
              <li key={i} className="group w-fit">
                <Link to="#" className="relative inline-block text-[#8C94A3]">
                  {item}
                  <span className="absolute left-0 bottom-0 h-0.5 w-0 bg-[var(--color-blue-light)] transition-all duration-500 group-hover:w-full"></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="w-full lg:w-1/2 text-center md:text-left mt-10">
          <p className="text-base font-bold --font-mono mb-4">LINKS RÁPIDOS</p>
          <ul className="text-sm space-y-2">
            {["Sobre", "Torne-se instrutor", "Contato", "Carreira"].map((item, i) => (
              <li key={i} className="group w-fit">
                <Link to="#" className="relative inline-block text-[#8C94A3]">
                  {item}
                  <span className="absolute left-0 bottom-0 h-0.5 w-0 bg-[var(--color-blue-light)] transition-all duration-500 group-hover:w-full"></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="w-full lg:w-1/2 text-center md:text-left mt-10">
          <p className="text-base font-bold --font-mono mb-4">APOIAR</p>
          <ul className="text-sm space-y-2">
            {["Central de ajuda", "Perguntas frequentes", "Termos e condições", "Política de privacidade"].map((item, i) => (
              <li key={i} className="group w-fit">
                <Link to="#" className="relative inline-block text-[#8C94A3]">
                  {item}
                  <span className="absolute left-0 bottom-0 h-0.5 w-0 bg-[var(--color-blue-light)] transition-all duration-500 group-hover:w-full"></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="w-full lg:w-1/2 text-center md:text-left mt-10">
          <p className="text-base font-bold --font-mono mb-4">BAIXE NOSSOS APLICATIVOS</p>
          <div className="flex flex-col items-center md:items-start gap-4">
            <img
              src={appstoreImg}
              alt="App Store"
              style={{ width: '167px', height: '58px' }}
            />
            <img
              src={playstoreImg}
              alt="Play Store"
              style={{ width: '183px', height: '58px' }}
            />
          </div>
        </div>
      </section>
      <section className="bg-[#030A14] px-6 py-12 max-w-full mx-auto flex justify-center items-center">
        <p className="text-white text-sm --font-inter text-center">
          © 2024 - CodeCraft. Todos os direitos reservados
        </p>
      </section>
    </>
  );
}
