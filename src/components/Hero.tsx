import Image from "next/image";
import Reveal, { RevealLines } from "@/components/Reveal";
import heroPhoto from "../../imglujav/IMG-20261014-WA0044.jpg";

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

export default function Hero() {
  return (
    <section id="inicio" className="flex h-[calc(100svh-2.5rem)] bg-white p-3 font-sans sm:p-4">
      <Reveal
        waitForIntro
        variant="shift"
        className="relative isolate h-full w-full overflow-hidden rounded-[1.75rem] bg-black text-white sm:rounded-[2.5rem]"
      >
        <Image
          src={heroPhoto}
          alt="Tractocamión de Transportes Lujav trasladando carga sobredimensionada por carretera"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[58%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/10" />
        <div className="relative flex h-full max-w-3xl flex-col justify-center px-6 py-16 sm:px-10 md:pr-56 lg:pl-16 lg:pr-60">
          <RevealLines
            as="h1"
            waitForIntro
            lines={["La carga pesada", "llega a tiempo."]}
            className="max-w-3xl text-[clamp(3rem,6.5vw,5.75rem)] leading-[0.95] font-semibold tracking-[-0.04em]"
          />
          <Reveal waitForIntro delay={160}>
            <p className="mt-6 max-w-md text-sm leading-6 text-white/75 sm:text-base">
              Transportes Lujav lleva más de 30 años moviendo carga de proyecto
              por carretera.
            </p>
          </Reveal>
          <Reveal
            waitForIntro
            delay={280}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
          <a
            href="#empresas"
            className="inline-flex items-center gap-3 rounded-full border border-[#ffb0b0]/45 bg-[#ff8a8a]/20 py-1.5 pr-1.5 pl-5 text-sm font-medium text-white"
          >
            Ver más
            <span className="flex size-8 items-center justify-center rounded-full bg-[#ffb0b0]/30">
              <ArrowIcon />
            </span>
          </a>
          <a
            href="mailto:trafico@transporteslujav.com.mx"
            className="inline-flex items-center gap-3 rounded-full bg-[#d00000] py-1.5 pr-1.5 pl-5 text-sm font-medium text-white"
          >
            Contacto
            <span className="flex size-8 items-center justify-center rounded-full bg-black/25 text-white">
              <ArrowIcon />
            </span>
          </a>
          </Reveal>
        </div>
      </Reveal>
    </section>
  );
}
