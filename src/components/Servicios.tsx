"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Reveal, { RevealLines } from "@/components/Reveal";
import almacenes from "../../imglujav/IMG-20261014-WA0155.jpg";
import flota from "../../imglujav/IMG-20261014-WA0252.jpg";
import transporte from "../../imglujav/IMG-20261207-WA0016.jpg";

const servicios: {
  indice: string;
  categoria: string;
  titulo: string;
  texto: string;
  imagen: StaticImageData;
  alt: string;
  incluye: string[];
}[] = [
  {
    indice: "01",
    categoria: "Almacén",
    titulo: "Almacenes y maniobras",
    texto: "Recepción, descarga y consolidación de la carga.",
    imagen: almacenes,
    alt: "Maniobra de contenedor con reach stacker en patio de Transportes Lujav",
    incluye: [
      "Recepción",
      "Descarga a piso",
      "Consolidación",
      "Reporte fotográfico",
      "Empapelado",
      "Maniobras",
      "Etiquetado",
      "Lavado",
      "Fumigación",
    ],
  },
  {
    indice: "02",
    categoria: "Flota",
    titulo: "Flota especializada",
    texto: "Equipos para carga pesada y sobredimensionada.",
    imagen: flota,
    alt: "Tractocamión de la flota especializada de Transportes Lujav",
    incluye: [
      "Plataformas 25–53 ft",
      "Cama baja 40 ft",
      "Low boy 80 t",
      "Modulares 250 t",
      "Jeep dolly",
    ],
  },
  {
    indice: "03",
    categoria: "Transporte",
    titulo: "Transporte",
    texto: "Tolvas, seca, dedicada, refrigerada y carga de proyecto.",
    imagen: transporte,
    alt: "Tractocamión de Transportes Lujav trasladando carga por carretera",
    incluye: [
      "120 tolvas",
      "12 graneleras",
      "Carga seca 40 y 53 ft",
      "Carga dedicada",
      "Carga refrigerada",
      "Trincaje certificado",
      "Camionetas 1.5 y 8 t",
    ],
  },
];

export default function Servicios() {
  const [abierto, setAbierto] = useState(0);

  return (
    <section
      id="servicios"
      className="scroll-mt-24 bg-white px-3 pb-3 font-sans text-[#171717] sm:px-4 sm:pb-4"
    >
      <Reveal className="overflow-hidden rounded-[1.75rem] bg-[#f7f7f7] px-6 py-14 sm:rounded-[2.5rem] sm:px-10 sm:py-16 lg:px-16">
        <RevealLines
          lines={["Servicios", "principales"]}
          className="max-w-3xl text-[clamp(2.25rem,5vw,4.25rem)] leading-[0.95] font-semibold tracking-[-0.04em] text-[#d00000]"
        />
        <Reveal delay={140}>
          <p className="mt-5 max-w-xl text-base leading-7 text-[#171717]/65">
            Almacén, equipo especializado y transporte para mover la carga.
          </p>
          <a
            href="/servicios"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#d00000]"
          >
            Ver servicios
            <span aria-hidden="true">→</span>
          </a>
        </Reveal>
        <div className="mt-12 overflow-hidden rounded-[1.5rem] bg-white">
          {servicios.map((servicio, index) => {
            const abiertoEste = abierto === index;
            const panelId = `servicio-${servicio.indice}`;

            return (
              <div
                key={servicio.indice}
                className="border-b border-black/8 last:border-b-0"
              >
                <button
                  type="button"
                  aria-expanded={abiertoEste}
                  aria-controls={panelId}
                  onClick={() => setAbierto(abiertoEste ? -1 : index)}
                  className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-7"
                >
                  <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#f3f3f3] py-1 pr-3 pl-1 text-xs font-medium tracking-[0.12em] text-[#171717]/70">
                    <span className="flex size-6 items-center justify-center rounded-full bg-[#d00000] text-[11px] text-white">
                      {servicio.indice}
                    </span>
                    {servicio.categoria}
                  </span>
                  <span className="min-w-0 flex-1 text-lg font-semibold tracking-[-0.03em] sm:text-2xl">
                    {servicio.titulo}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`flex size-8 shrink-0 items-center justify-center rounded-full bg-[#f3f3f3] text-[#171717]/70 transition-transform duration-300 ${
                      abiertoEste ? "rotate-45" : ""
                    }`}
                  >
                    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.75">
                      <path d="M8 2 V14" />
                      <path d="M2 8 H14" />
                    </svg>
                  </span>
                </button>
                <div
                  id={panelId}
                  role="region"
                  inert={abiertoEste ? undefined : true}
                  className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    abiertoEste ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="grid gap-5 px-5 pb-6 sm:px-7 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-center">
                      <div className="relative h-52 overflow-hidden rounded-2xl sm:h-64">
                        <Image
                          src={servicio.imagen}
                          alt={servicio.alt}
                          fill
                          sizes="(min-width: 1024px) 40vw, 100vw"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="text-[15px] leading-6 text-[#171717]/60">
                          {servicio.texto}
                        </p>
                        <ul className="mt-4 grid grid-cols-2 gap-2">
                          {servicio.incluye.map((item) => (
                            <li
                              key={item}
                              className="rounded-xl bg-[#f3f3f3] px-3 py-2.5 text-sm leading-5 text-[#171717]/70"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
