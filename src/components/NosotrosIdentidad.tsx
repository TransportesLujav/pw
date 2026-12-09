import Image, { type StaticImageData } from "next/image";
import Reveal from "@/components/Reveal";
import mision from "../../imglujav/jbgomez-6.jpg";
import vision from "../../imglujav/jbgomez-32.jpg";
import valores from "../../imglujav/jbgomez-16.jpg";

const pilares: {
  etiqueta: string;
  titulo: string;
  texto: string;
  notas: string[];
  imagen: StaticImageData;
  alt: string;
}[] = [
  {
    etiqueta: "Misión",
    titulo: "Excelencia",
    texto:
      "Transformar la logística en México a través de soluciones innovadoras y eficientes, superando expectativas y creando conexiones que impulsan el éxito de nuestros clientes.",
    notas: ["Eficiencia", "Innovación"],
    imagen: mision,
    alt: "Tractocamión amarillo de Transportes Lujav en carretera",
  },
  {
    etiqueta: "Visión",
    titulo: "Liderazgo",
    texto:
      "Ser el referente líder en transporte en México, por innovación tecnológica, excelencia operativa y compromiso con la satisfacción del cliente.",
    notas: ["Tecnología", "Crecimiento"],
    imagen: vision,
    alt: "Tractocamión de Transportes Lujav con plataforma modular y carga cubierta",
  },
  {
    etiqueta: "Valores",
    titulo: "Integridad",
    texto: "",
    notas: [
      "Compromiso con la excelencia",
      "Confianza y responsabilidad",
      "Innovación constante",
    ],
    imagen: valores,
    alt: "Tractocamión de Transportes Lujav con carga de proyecto junto a un patio de contenedores",
  },
];

export default function NosotrosIdentidad() {
  return (
    <section className="bg-white px-3 pt-3 font-sans text-[#171717] sm:px-4">
      <div className="grid gap-3 lg:grid-cols-3">
        {pilares.map((pilar) => (
          <Reveal
            key={pilar.etiqueta}
            className="overflow-hidden rounded-[1.75rem] bg-[#f7f7f7] sm:rounded-[2.5rem]"
          >
            <div className="relative h-64">
              <Image
                src={pilar.imagen}
                alt={pilar.alt}
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="px-6 py-8 sm:px-8">
              <p className="text-xs font-medium tracking-[0.16em] text-[#d00000] uppercase">
                {pilar.etiqueta}
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-[-0.04em]">
                {pilar.titulo}
              </h2>
              {pilar.texto ? (
                <p className="mt-4 text-sm leading-6 text-[#171717]/70">{pilar.texto}</p>
              ) : null}
              <ul className="mt-5 flex flex-wrap gap-2">
                {pilar.notas.map((nota) => (
                  <li
                    key={nota}
                    className="rounded-full bg-white px-3 py-1.5 text-sm text-[#171717]/75"
                  >
                    {nota}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
