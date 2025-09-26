import { Link } from "react-router-dom";
import camaleaoLogo from "../../../assets/icons/LOGO_SVG.svg";
import facebookIcon from "../../../assets/icons/facebook.png";
import facebookHoverIcon from "../../../assets/icons/facebook-hover.png";
import instagramIcon from "../../../assets/icons/instagram.png";
import instagramHoverIcon from "../../../assets/icons/instagram-hover.png";
import linkedinIcon from "../../../assets/icons/linkedin.png";
import linkedinHoverIcon from "../../../assets/icons/linkedin-hover.png";
import twitterIcon from "../../../assets/icons/twitter.png";
import twitterHoverIcon from "../../../assets/icons/twitter-hover.png";
import youtubeIcon from "../../../assets/icons/youtube.png";
import youtubeHoverIcon from "../../../assets/icons/youtube-hover.png";
import appstoreImg from "../../../assets/icons/DOWNLOAD_ICON_PNG.png";
import playstoreImg from "../../../assets/icons/DOWNLOAD_ICON_2_PNG.png";
import { useState } from "react";

const socialMediaIcons = [
  {
    name: "Facebook",
    alt: "Ícone do Facebook",
    defaultSrc: facebookIcon,
    hoverSrc: facebookHoverIcon,
    url: "#",
  },
  {
    name: "Instagram",
    alt: "Ícone do Instagram",
    defaultSrc: instagramIcon,
    hoverSrc: instagramHoverIcon,
    url: "#",
  },
  {
    name: "LinkedIn",
    alt: "Ícone do LinkedIn",
    defaultSrc: linkedinIcon,
    hoverSrc: linkedinHoverIcon,
    url: "#",
  },
  {
    name: "Twitter",
    alt: "Ícone do Twitter",
    defaultSrc: twitterIcon,
    hoverSrc: twitterHoverIcon,
    url: "#",
  },
  {
    name: "YouTube",
    alt: "Ícone do YouTube",
    defaultSrc: youtubeIcon,
    hoverSrc: youtubeHoverIcon,
    url: "#",
  },
];

const footerSections = [
  {
    title: "MAIS ACESSADOS",
    links: [
      { name: "Desenvolvimento", url: "/" },
      { name: "HTML", url: "/" },
      { name: "Java", url: "/" },
      { name: "CSS", url: "/" },
    ],
  },
  {
    title: "LINKS RÁPIDOS",
    links: [
      { name: "Sobre", url: "/" },
      { name: "Torne-se instrutor", url: "/" },
      { name: "Contato", url: "/" },
      { name: "Carreira", url: "/" },
    ],
  },
  {
    title: "APOIAR",
    links: [
      { name: "Central de ajuda", url: "/" },
      { name: "Perguntas frequentes", url: "/" },
      { name: "Termos e condições", url: "/" },
      { name: "Política de privacidade", url: "/" },
    ],
  },
];

export function Footer() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <>
      <section
        data-testid="app-footer"
        className="flex flex-col lg:flex-row items-center justify-center px-6 py-24 max-w-10/12 mx-auto gap-18"
      >
        <div className="w-full lg:w-1/2 flex flex-col items-left mt-14">
          <div className="flex gap-4 mr-28 mb-4">
            <img src={camaleaoLogo} alt="Logo CodeCraft" />
          </div>

          <p className="mb-4 font-inter text-[#8C94A3] whitespace-nowrap">
            A maior plataforma adaptativa para ensino de programação!
          </p>

          <div className="flex items-center gap-2">
            {socialMediaIcons.map((icon, index) => (
              <a
                href={icon.url}
                target="_blank"
                rel="noopener noreferrer"
                key={index}
              >
                <img
                  src={hovered === index ? icon.hoverSrc : icon.defaultSrc}
                  alt={icon.alt}
                  className="w-12 cursor-pointer"
                  onMouseEnter={() => setHovered(index)}
                  onMouseLeave={() => setHovered(null)}
                />
              </a>
            ))}
          </div>
        </div>

        <div className="flex w-full gap-10">
          {footerSections.map((section, sectionIndex) => (
            <div
              key={sectionIndex}
              className="w-full lg:w-1/2 text-center md:text-left mt-10"
            >
              <p className="text-base font-medium font-inter mb-4">
                {section.title}
              </p>
              <ul className="text-md space-y-2 font-inter">
                {section.links.map((link, i) => (
                  <li key={i} className="group w-fit">
                    <Link
                      to={link.url}
                      className="relative inline-block text-[#8C94A3]"
                    >
                      {link.name}
                      <span className="absolute left-0 bottom-0 h-0.5 w-0 bg-[var(--color-blue-light)] transition-all duration-500 group-hover:w-full"></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="w-full lg:w-1/2 text-center md:text-left mt-10">
          <p className="text-base font-bold font-inter mb-4 uppercase">
            Baixe nosso aplicativo
          </p>
          <div className="flex flex-col items-center md:items-start gap-4">
            <a href="#" target="_blank" rel="noopener noreferrer">
              <img
                src={appstoreImg}
                alt="App Store"
                style={{ width: "167px" }}
              />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer">
              <img
                src={playstoreImg}
                alt="Play Store"
                style={{ width: "183px" }}
              />
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#030A14] w-full flex justify-center items-center px-6 py-8">
        <p className="text-[#8C93A3] text-sm font-inter text-center w-full max-w-screen-lg">
          © {new Date().getFullYear()} - CodeCraft. Todos os direitos reservados
        </p>
      </section>
    </>
  );
}
