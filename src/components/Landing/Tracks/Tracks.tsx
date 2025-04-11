import React from "react";
import { Track } from "../../../interfaces/Track";

import background from "@/assets/images/BG_DOBRA_3.jpg";
import divisor from "../../../assets/icons/DIVISOR_DOBRA3_PNG.png";
import algoritmos from "@/assets/icons/Algoritmos.png";
import design from "@/assets/icons/Design.png";
import html from "@/assets/icons/HTML.png";
import db from "@/assets/icons/Banco_de_Dados.png";
import mobile from "@/assets/icons/Movel.png";
import css from "@/assets/icons/CSS.png";
import js from "@/assets/icons/JavaScript.png";
import java from "@/assets/icons/Java.png";
import games from "@/assets/icons/Jogos.png";
import ia from "@/assets/icons/IA.png";

const tracks: Track[] = [
  { nome: "Algoritmos", unidades: 7, cor: "bg-purple-100", icon: algoritmos },
  { nome: "Design de UI/UX", unidades: 10, cor: "bg-green-100", icon: design },
  { nome: "HTML", unidades: 8, cor: "bg-orange-100", icon: html },
  { nome: "Banco de Dados", unidades: 9, cor: "bg-pink-100", icon: db },
  { nome: "Móvel", unidades: 9, cor: "bg-red-100", icon: mobile },
  { nome: "CSS", unidades: 6, cor: "bg-gray-100", icon: css },
  { nome: "JavaScript", unidades: 8, cor: "bg-purple-100", icon: js },
  { nome: "Java", unidades: 14, cor: "bg-white", icon: java },
  { nome: "Jogos", unidades: 8, cor: "bg-orange-100", icon: games },
  {
    nome: "IA e Machine Learning",
    unidades: 9,
    cor: "bg-pink-100",
    icon: ia,
  },
];

export function Tracks(): React.JSX.Element {
  return (
    <section
      data-testid="app-tracks"
      style={{ backgroundImage: `url(${background})` }}
      className="min-h-screen text-white pb-4"
    >
      <img
        src={divisor}
        alt="Divisor de dobra"
        className="w-[230.81px] h-[58.5px] mx-auto block"
      />
      <h1 className="text-heading-3 md:text-heading-2 font-bold font-mono text-center mb-10 pt-20">
        Conheça nossas Trilhas
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {tracks.map((track, index) => (
          <div
            key={index}
            className={`rounded-xl px-12 py-6 ${track.cor} text-black font-inter shadow-lg flex items-center gap-4 hover:scale-105 transition-transform cursor-pointer`}
          >
            <img
              src={track.icon}
              alt={track.nome}
              className="w-16 h-16 object-contain"
            />
            <div>
              <h2 className="font-semibold text-normal pb-1">{track.nome}</h2>
              <p className="text-small">{track.unidades} Unidades</p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center pt-10 pb-20 font-mono text-heading-6">
        <button className="btn btn-gradient">Explorar Trilhas</button>
      </div>
    </section>
  );
}
