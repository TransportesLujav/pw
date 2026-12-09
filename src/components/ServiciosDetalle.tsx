import Image, { type StaticImageData } from "next/image";
import Reveal from "@/components/Reveal";
import almacenes from "../../imglujav/IMG-20261014-WA0155.jpg";
import flota from "../../imglujav/IMG-20261014-WA0252.jpg";
import transporte from "../../imglujav/IMG-20261207-WA0016.jpg";
import patio from "../../imglujav/jbgomez-16.jpg";
import nave from "../../imglujav/jbgomez-68.jpg";
import tracto from "../../imglujav/jbgomez-2.jpg";
import modular from "../../imglujav/jbgomez-32.jpg";
import aerea from "../../imglujav/jbgomez-1.jpg";
import convoy from "../../imglujav/jbgomez-50.jpg";

const grupos: {
  titulo: string;
  texto: string;
  imagen: StaticImageData;
  alt: string;
  extras: { imagen: StaticImageData; alt: string }[];
  listas: { nombre: string; items: string[] }[];
}[] = [
  {
    titulo: "Almacenes y maniobras",
    texto: "Recepción, protección y resguardo de la carga.",
    imagen: almacenes,
    alt: "Maniobra de contenedor con reach stacker en patio de Transportes Lujav",
    extras: [
      {
        imagen: patio,
        alt: "Carga de proyecto de Transportes Lujav junto a un patio de contenedores",
      },
      {
        imagen: nave,
        alt: "Convoy de Transportes Lujav junto a una nave industrial",
      },
    ],
    listas: [
      {
        nombre: "Carga",
        items: [
          "Recepción de mercancía",
          "Descarga de camión a piso",
          "Consolidación en contenedor",
          "Reporte fotográfico",
        ],
      },
      {
        nombre: "Contenedor",
        items: ["Empapelado", "Maniobras", "Etiquetado", "Lavado", "Fumigación"],
      },
    ],
  },
  {
    titulo: "Flota especializada",
    texto: "Equipos disponibles para carga pesada.",
    imagen: flota,
    alt: "Tractocamión de la flota especializada de Transportes Lujav",
    extras: [
      {
        imagen: tracto,
        alt: "Vista aérea de tractocamiones de Transportes Lujav en carretera",
      },
      {
        imagen: modular,
        alt: "Tractocamión de Transportes Lujav con plataforma modular y carga cubierta",
      },
    ],
    listas: [
      {
        nombre: "Equipos",
        items: [
          "Plataformas 25, 40, 48 y 53 ft",
          "Cama baja 40 ft, 3 y 4 ejes",
          "Low boy abatible 35, 50 y 80 t",
          "Modulares porta tanques, hasta 250 t",
          "Jeep dolly, 2 ejes, 8 y 16 ruedas",
        ],
      },
    ],
  },
  {
    titulo: "Transporte",
    texto: "Tolvas, seca, dedicada, refrigerada y carga de proyecto.",
    imagen: transporte,
    alt: "Tractocamión de Transportes Lujav trasladando carga por carretera",
    extras: [
      {
        imagen: aerea,
        alt: "Vista aérea de un tractocamión con caja cubierta en carretera",
      },
      {
        imagen: convoy,
        alt: "Convoy de Transportes Lujav con carga de proyecto en carretera",
      },
    ],
    listas: [
      {
        nombre: "Tolvas",
        items: [
          "120 unidades, full y sencillas",
          "30, 40, 45 y 50 m³",
          "12 graneleras de 2 y 3 ejes",
        ],
      },
      {
        nombre: "Cajas",
        items: ["Carga seca 40 y 53 ft", "Caja seca 20 ft", "Caja seca 53 ft"],
      },
      {
        nombre: "Dedicada",
        items: [
          "Camión rabón",
          "Plataforma 20 y 30 ft",
          "Porta contenedores",
          "Refrigerado 20 ft",
          "Rabón con plataforma hidráulica",
        ],
      },
      {
        nombre: "Refrigerada",
        items: ["Contenedor refrigerado", "Moto-generador incluido"],
      },
      {
        nombre: "Especiales",
        items: [
          "Custodia blindada y no blindada",
          "Estudio de ruta",
          "Carga de proyecto",
          "Trincaje con certificado",
          "Aseguramiento de carga",
        ],
      },
      {
        nombre: "Camionetas",
        items: ["1.5 t", "8 t"],
      },
    ],
  },
];

export default function ServiciosDetalle() {
  return (
    <div className="bg-white px-3 pt-3 font-sans text-[#171717] sm:px-4">
      {grupos.map((grupo) => (
        <Reveal
          key={grupo.titulo}
          className="mb-3 overflow-hidden rounded-[1.75rem] bg-[#f7f7f7] p-2 sm:rounded-[2.5rem] sm:p-3"
        >
          <div className="grid gap-2 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
            <div className="relative min-h-72 overflow-hidden rounded-[1.25rem] sm:min-h-96">
              <Image
                src={grupo.imagen}
                alt={grupo.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
              {grupo.extras.map((extra) => (
                <div
                  key={extra.alt}
                  className="relative min-h-40 overflow-hidden rounded-[1.25rem] sm:min-h-48"
                >
                  <Image
                    src={extra.imagen}
                    alt={extra.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="px-4 py-8 sm:px-8 sm:py-10">
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] leading-[0.95] font-semibold tracking-[-0.04em] text-[#d00000]">
              {grupo.titulo}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#171717]/65">
              {grupo.texto}
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {grupo.listas.map((lista) => (
                <div key={lista.nombre}>
                  <p className="text-xs font-medium tracking-[0.14em] text-[#d00000] uppercase">
                    {lista.nombre}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {lista.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full bg-white px-3 py-1.5 text-sm text-[#171717]/75"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
