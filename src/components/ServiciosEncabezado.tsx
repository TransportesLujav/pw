import Image from "next/image";
import Reveal, { RevealLines } from "@/components/Reveal";

export default function ServiciosEncabezado() {
  return (
    <section className="bg-white px-3 pt-3 font-sans text-white sm:px-4">
      <Reveal className="relative isolate overflow-hidden rounded-[1.75rem] bg-[#d00000] px-6 py-16 sm:rounded-[2.5rem] sm:px-10 sm:py-20 lg:px-16">
        <Image
          src="/descargar.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="relative">
          <p className="text-sm font-medium tracking-[0.16em] uppercase text-white/70">
            Transportes Lujav
          </p>
          <RevealLines
            as="h1"
            lines={["Servicios"]}
            className="mt-4 max-w-3xl text-[clamp(3rem,7vw,5.5rem)] leading-[0.95] font-semibold tracking-[-0.04em]"
          />
          <Reveal delay={140}>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/80">
              Contenedores, granel, refrigerados, equipo pesado y almacén.
              Cobertura nacional e internacional. Servicio 24/7.
            </p>
          </Reveal>
        </div>
      </Reveal>
    </section>
  );
}
