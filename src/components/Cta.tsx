import Image, { type StaticImageData } from "next/image";
import type { CSSProperties } from "react";
import Reveal, { RevealLines } from "@/components/Reveal";
import tanques from "../../imglujav/IMG-20261014-WA0021.jpg";
import camion from "../../imglujav/IMG-20261014-WA0252.jpg";
import carretera from "../../imglujav/IMG-20261207-WA0016.jpg";
import equipo from "../../imglujav/IMG-20261207-WA0009.jpg";

const cifras = [
  { valor: "+30", detalle: "Años de experiencia" },
  { valor: "+23", detalle: "Clientes" },
  { valor: "+100", detalle: "Camiones" },
  { valor: "99.5%", detalle: "Entregas a tiempo" },
];

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="size-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <path d="M4 12 L12 4" />
      <path d="M6 4 H12 V10" />
    </svg>
  );
}

function Foto({
  src,
  className,
  style,
}: {
  src: StaticImageData;
  className: string;
  style: CSSProperties;
}) {
  return (
    <div
      className={`pointer-events-none absolute hidden overflow-hidden rounded-2xl shadow-[0_18px_40px_rgba(0,0,0,0.35)] lg:block ${className}`}
      style={style}
    >
      <Image src={src} alt="" fill sizes="220px" className="object-cover" />
    </div>
  );
}

export default function Cta() {
  return (
    <section
      id="contacto"
      className="scroll-mt-24 bg-white px-3 pb-3 font-sans sm:px-4 sm:pb-4"
    >
      <Reveal className="relative overflow-hidden rounded-[1.75rem] bg-[#8d1a28] text-white sm:rounded-[2.5rem]">
        <Image
          src="/descargar.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.14),transparent_62%)]" />
        <Foto
          src={tanques}
          className="h-36 w-28 lg:h-44 lg:w-36"
          style={{ top: "14%", left: "-2rem", transform: "rotate(-12deg)" }}
        />
        <Foto
          src={camion}
          className="h-36 w-28 lg:h-44 lg:w-32"
          style={{ bottom: "8%", left: "1.25rem", transform: "rotate(-6deg)" }}
        />
        <Foto
          src={carretera}
          className="h-40 w-32 lg:h-48 lg:w-36"
          style={{ top: "12%", right: "-1.5rem", transform: "rotate(8deg)" }}
        />
        <Foto
          src={equipo}
          className="h-36 w-28 lg:h-44 lg:w-32"
          style={{ bottom: "10%", right: "1.25rem", transform: "rotate(12deg)" }}
        />
        <div className="relative z-10 flex flex-col items-center px-6 py-14 text-center sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <RevealLines
            lines={["Hablemos de tu carga."]}
            className="max-w-3xl text-[clamp(2.15rem,4.6vw,3.75rem)] leading-[1.02] font-semibold tracking-[-0.04em]"
          />
          <Reveal delay={140}>
            <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-white/80 sm:text-base">
              Escríbenos o llama. Servicio 24/7. Atención de lunes a viernes,
              de 9:00 a 19:00.
            </p>
          </Reveal>
          <Reveal
            delay={220}
            className="mt-7 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href="mailto:trafico@transporteslujav.com.mx"
              className="inline-flex items-center gap-3 rounded-full bg-white py-1.5 pr-1.5 pl-5 text-sm font-medium text-[#171717]"
            >
              Contacto
              <span className="flex size-8 items-center justify-center rounded-full bg-[#d00000] text-white">
                <ArrowIcon />
              </span>
            </a>
            <a
              href="tel:9242427410"
              className="inline-flex items-center gap-3 rounded-full border border-white/50 bg-white/15 py-1.5 pr-1.5 pl-5 text-sm font-medium text-white"
            >
              924 24 27 410
              <span className="flex size-8 items-center justify-center rounded-full bg-white/20">
                <ArrowIcon />
              </span>
            </a>
          </Reveal>
          <dl className="mt-12 grid w-full max-w-3xl grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
            {cifras.map((cifra, index) => (
              <Reveal key={cifra.detalle} delay={80 + index * 60}>
                <dt className="text-[clamp(1.75rem,3vw,2.6rem)] leading-none font-semibold tracking-[-0.04em]">
                  {cifra.valor}
                </dt>
                <dd className="mt-2 text-sm text-white/70">{cifra.detalle}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </Reveal>
    </section>
  );
}
