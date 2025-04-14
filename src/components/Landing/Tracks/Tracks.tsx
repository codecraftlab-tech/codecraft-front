import React from "react";
import { TrackProps } from "../../../interfaces/TrackProps";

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
import { Button } from "@/components/common/Button";
import { TrackCard } from "../TrackCard";

const tracks: TrackProps[] = [
  { name: "Algoritmos", quantity: 7, color: "bg-purple-100", icon: algoritmos },
  {
    name: "Design de UI/UX",
    quantity: 10,
    color: "bg-green-100",
    icon: design,
  },
  { name: "HTML", quantity: 8, color: "bg-orange-100", icon: html },
  { name: "Banco de Dados", quantity: 9, color: "bg-pink-100", icon: db },
  { name: "Móvel", quantity: 9, color: "bg-red-100", icon: mobile },
  { name: "CSS", quantity: 6, color: "bg-gray-100", icon: css },
  { name: "JavaScript", quantity: 8, color: "bg-purple-100", icon: js },
  { name: "Java", quantity: 14, color: "bg-white", icon: java },
  { name: "Jogos", quantity: 8, color: "bg-orange-100", icon: games },
  {
    name: "IA e Machine Learning",
    quantity: 9,
    color: "bg-pink-100",
    icon: ia,
  },
];

export function Tracks(): React.JSX.Element {
  return (
    <section
      data-testid="app-tracks"
      style={{ backgroundImage: `url(${background})` }}
      className="min-h-screen text-white pb-17"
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
          <TrackCard track={track} index={index} key={index} />
        ))}
      </div>
      <div className="flex justify-center pt-10 pb-20 font-mono text-heading-6">
        <Button
          btn="btn"
          btnType="btn-gradient"
          font="font-mono"
          text="text-large"
        >
          Explorar Trilhas
        </Button>
      </div>
    </section>
  );
}
