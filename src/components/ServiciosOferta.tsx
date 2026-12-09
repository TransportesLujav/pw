import Image, { type StaticImageData } from "next/image";
import Reveal, { RevealLines } from "@/components/Reveal";
import contenedores from "../../imglujav/jbgomez-16.jpg";
import granel from "../../imglujav/jbgomez-1.jpg";
import refrigerados from "../../imglujav/jbgomez-6.jpg";
import ruta from "../../imglujav/jbgomez-2.jpg";
import pesadoFoto from "../../imglujav/jbgomez-32.jpg";
import consolidacion from "../../imglujav/jbgomez-68.jpg";
import almacenaje from "../../imglujav/jbgomez-103.jpg";
import convoy from "../../imglujav/jbgomez-122.jpg";
import aereo from "../../imglujav/jbgomez-81.jpg";

const oferta: {
  titulo: string;
  texto: string;
  detalle: string;
  imagen: StaticImageData;
  alt: string;
}[] = [
  {
    titulo: "Contenedores",
    texto: "Estándar, High Cube, Open Top, Flat Rack e Isotank.",
    detalle: "20, 40, 45 y 53 ft",
    imagen: contenedores,
    alt: "Tractocamión de Transportes Lujav con carga de proyecto junto a un patio de contenedores",
  },
  {
    titulo: "Granel",
    texto: "Materiales a granel y grado alimenticio.",
    detalle: "Tolvas y graneleras",
    imagen: granel,
    alt: "Vista aérea de un tractocamión con caja cubierta en carretera",
  },
  {
    titulo: "Refrigerados",
    texto: "Control de temperatura para productos perecederos.",
    detalle: "Contenedor y moto-generador",
    imagen: refrigerados,
    alt: "Tractocamión amarillo de Transportes Lujav en carretera",
  },
  {
    titulo: "Equipo pesado",
    texto: "Maquinaria y carga sobredimensionada.",
    detalle: "Hasta 250 t",
    imagen: pesadoFoto,
    alt: "Tractocamión de Transportes Lujav con plataforma modular y carga cubierta",
  },
  {
    titulo: "Consolidación",
    texto: "Consolidación y desconsolidación de la carga.",
    detalle: "",
    imagen: consolidacion,
    alt: "Convoy de Transportes Lujav junto a una nave industrial",
  },
  {
    titulo: "Almacenaje",
    texto: "Almacenaje y resguardo de mercancías.",
    detalle: "",
    imagen: almacenaje,
    alt: "Convoy de Transportes Lujav en una zona de patios y almacenes",
  },
];

const pesado = [
  "Low boy abatible hasta 100 t",
  "Camas bajas extendibles",
  "Low boy abatible extendible",
  "Plataforma extendible hasta 54 m",
  "Porta palas eólicos",
  "Modular 250 t",
  "Camas bajas con rampa hidráulica",
];

export default function ServiciosOferta() {
  return (
    <section className="bg-white px-3 pt-3 font-sans text-[#171717] sm:px-4">
      <Reveal className="rounded-[1.75rem] bg-[#f7f7f7] px-4 py-10 sm:rounded-[2.5rem] sm:px-8 sm:py-14 lg:px-12">
        <RevealLines
          lines={["Qué movemos"]}
          className="max-w-3xl px-2 text-[clamp(2.25rem,5vw,4.25rem)] leading-[0.95] font-semibold tracking-[-0.04em] text-[#d00000] sm:px-2"
        />

        <div className="mt-8 grid gap-3 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)]">
          <article className="relative min-h-[28rem] overflow-hidden rounded-[1.5rem]">
            <Image
              src={convoy}
              alt="Convoy de Transportes Lujav trasladando carga de proyecto por carretera"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10" />
            <div className="relative flex h-full min-h-[28rem] flex-col justify-end p-6 sm:p-8">
              <p className="text-xs font-medium tracking-[0.16em] text-white/70 uppercase">
                Equipo pesado
              </p>
              <p className="mt-2 max-w-md text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
                Carga sobredimensionada y de proyecto.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {pesado.map((item) => (
                  <li
                    key={item}
                    className="rounded-full bg-white/15 px-3 py-1.5 text-sm text-white backdrop-blur-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <div className="relative min-h-52 overflow-hidden rounded-[1.5rem]">
              <Image
              src={ruta}
              alt="Vista aérea de tractocamiones de Transportes Lujav en carretera"
                fill
                sizes="(min-width: 1024px) 30vw, 50vw"
                className="object-cover object-[center_40%]"
              />
            </div>
            <div className="relative min-h-52 overflow-hidden rounded-[1.5rem]">
              <Image
                src={aereo}
                alt="Vista aérea de un convoy de Transportes Lujav con carga cubierta"
                fill
                sizes="(min-width: 1024px) 30vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {oferta.map((item) => (
            <article
              key={item.titulo}
              className="overflow-hidden rounded-[1.25rem] bg-white"
            >
              <div className="relative h-48">
                <Image
                  src={item.imagen}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-semibold tracking-[-0.03em]">
                  {item.titulo}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#171717]/65">{item.texto}</p>
                {item.detalle ? (
                  <p className="mt-4 text-sm font-medium text-[#d00000]">{item.detalle}</p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
