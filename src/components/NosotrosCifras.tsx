import Image from "next/image";
import Reveal from "@/components/Reveal";
import convoy from "../../imglujav/jbgomez-122.jpg";

const cifras = [
  { valor: "+30", detalle: "Años" },
  { valor: "+100", detalle: "Unidades" },
  { valor: "+50", detalle: "Propias" },
  { valor: "+23", detalle: "Clientes" },
  { valor: "99.5%", detalle: "A tiempo" },
  { valor: "24/7", detalle: "Servicio" },
];

export default function NosotrosCifras() {
  return (
    <section className="bg-white px-3 pt-3 font-sans text-white sm:px-4">
      <Reveal className="relative min-h-[32rem] overflow-hidden rounded-[1.75rem] sm:rounded-[2.5rem]">
        <Image
          src={convoy}
          alt="Convoy de Transportes Lujav trasladando carga de proyecto por carretera"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/20" />
        <div className="relative flex min-h-[32rem] flex-col justify-end px-6 py-10 sm:px-10 sm:py-14 lg:px-16">
          <p className="max-w-xl text-base leading-7 text-white/85">
            Eficiencia e innovación operativa. 99.5% de entregas a tiempo y
            cobertura nacional e internacional.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {cifras.map((cifra) => (
                <li key={cifra.detalle} className="rounded-2xl bg-white/15 px-4 py-4 backdrop-blur-sm">
                <p className="text-3xl font-semibold tracking-[-0.04em]">{cifra.valor}</p>
                <p className="mt-1 text-sm text-white/75">{cifra.detalle}</p>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
