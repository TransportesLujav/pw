import Image from "next/image";
import Reveal, { RevealLines } from "@/components/Reveal";

const empresas = [
  { src: "/empresas/hapag-lloyd.png", alt: "Hapag-Lloyd" },
  { src: "/empresas/maersk.png", alt: "Maersk" },
  { src: "/empresas/msc.png", alt: "MSC" },
  { src: "/empresas/hamburg-sud.png", alt: "Hamburg Süd" },
  { src: "/empresas/dhl.png", alt: "DHL" },
  { src: "/empresas/csa.png", alt: "CSA" },
  { src: "/empresas/dak.png", alt: "DAK Américas" },
  { src: "/empresas/fepa.png", alt: "FEPA" },
  { src: "/empresas/aniq.png", alt: "ANIQ" },
  { src: "/empresas/isquisa.png", alt: "ISQUISA" },
  { src: "/empresas/yara.png", alt: "Yara" },
  { src: "/empresas/liebherr.png", alt: "Liebherr" },
  { src: "/empresas/zeit.png", alt: "ZEIT" },
  { src: "/empresas/pluscargo.png", alt: "Pluscargo" },
  { src: "/empresas/soluciones-integrales.png", alt: "Soluciones Integrales" },
  { src: "/empresas/sqm.png", alt: "SQM" },
  { src: "/empresas/whale.png", alt: "Whale Logistics" },
  { src: "/empresas/sig.png", alt: "Servicios Integrales del Golfo" },
];

export default function Empresas() {
  const filas = [empresas, empresas];

  return (
    <section
      id="empresas"
      className="scroll-mt-24 bg-white px-3 pb-3 font-sans text-[#171717] sm:px-4 sm:pb-4"
    >
      <Reveal className="relative overflow-hidden rounded-[1.75rem] bg-[#8d1a28] sm:rounded-[2.5rem]">
        <Image
          src="/descargar.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="relative z-10 px-6 pt-14 pb-12 sm:px-10 sm:pt-16 sm:pb-14 lg:px-16">
          <RevealLines
            lines={["Empresas que confían", "en nosotros"]}
            className="max-w-3xl text-[clamp(2.25rem,5vw,4.25rem)] leading-[0.95] font-semibold tracking-[-0.04em] text-white"
          />
          <Reveal delay={160}>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/80">
              Navieras, industria y logística que mueven su carga con
              Transportes Lujav.
            </p>
            <a
              href="/nosotros"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white"
            >
              Ver nosotros
              <span aria-hidden="true">→</span>
            </a>
          </Reveal>
        </div>
        <Reveal
          delay={260}
          className="logo-marquee relative z-10 border-t border-white/20 py-8"
        >
          <ul className="logo-marquee-track">
            {filas.map((fila, indice) =>
              fila.map((empresa) => (
                <li
                  key={`${empresa.alt}-${indice}`}
                  aria-hidden={indice === 1 ? true : undefined}
                  className="logo-marquee-item"
                >
                  <img
                    src={empresa.src}
                    alt={indice === 1 ? "" : empresa.alt}
                    className="brightness-0 invert"
                  />
                </li>
              )),
            )}
          </ul>
        </Reveal>
      </Reveal>
    </section>
  );
}
