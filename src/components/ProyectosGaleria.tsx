"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import fotos from "@/components/proyectosFotos";

export default function ProyectosGaleria() {
  const [abierta, setAbierta] = useState<number | null>(null);

  useEffect(() => {
    if (abierta === null) return;

    const alTeclado = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") setAbierta(null);
      if (evento.key === "ArrowRight") {
        setAbierta((actual) =>
          actual === null ? actual : (actual + 1) % fotos.length,
        );
      }
      if (evento.key === "ArrowLeft") {
        setAbierta((actual) =>
          actual === null ? actual : (actual - 1 + fotos.length) % fotos.length,
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", alTeclado);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", alTeclado);
    };
  }, [abierta]);

  const foto = abierta === null ? null : fotos[abierta];

  return (
    <section className="bg-white px-3 py-3 font-sans sm:px-4">
      <div className="columns-2 gap-3 sm:columns-3 lg:columns-4">
        {fotos.map((imagen, indice) => (
          <button
            key={imagen.src}
            type="button"
            className="mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl"
            onClick={() => setAbierta(indice)}
          >
            <Image
              src={imagen}
              alt={`Proyecto de Transportes Lujav ${indice + 1}`}
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="h-auto w-full"
            />
          </button>
        ))}
      </div>

      {foto && abierta !== null ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Fotografía del proyecto"
          onClick={() => setAbierta(null)}
        >
          <button
            type="button"
            className="absolute top-4 right-4 rounded-full bg-white px-4 py-1.5 text-sm font-medium text-[#d00000]"
            onClick={() => setAbierta(null)}
          >
            Cerrar
          </button>
          <button
            type="button"
            aria-label="Anterior"
            className="absolute left-3 rounded-full bg-white/90 px-3 py-2 text-sm font-medium text-[#d00000] sm:left-6"
            onClick={(evento) => {
              evento.stopPropagation();
              setAbierta((abierta - 1 + fotos.length) % fotos.length);
            }}
          >
            ←
          </button>
          <div
            className="relative h-[85vh] w-[90vw]"
            onClick={(evento) => evento.stopPropagation()}
          >
            <Image
              src={foto}
              alt={`Proyecto de Transportes Lujav ${abierta + 1}`}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>
          <button
            type="button"
            aria-label="Siguiente"
            className="absolute right-3 rounded-full bg-white/90 px-3 py-2 text-sm font-medium text-[#d00000] sm:right-6"
            onClick={(evento) => {
              evento.stopPropagation();
              setAbierta((abierta + 1) % fotos.length);
            }}
          >
            →
          </button>
          <p className="absolute bottom-4 text-sm text-white/80">
            {abierta + 1} / {fotos.length}
          </p>
        </div>
      ) : null}
    </section>
  );
}
