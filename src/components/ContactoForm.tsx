"use client";

import { useState, type FormEvent } from "react";

const correoTrafico = "trafico@transporteslujav.com.mx";

const campo =
  "mt-1.5 w-full rounded-xl border border-black/10 bg-white px-3 py-2.5 font-sans text-sm font-normal leading-5 tracking-normal text-[#171717] normal-case outline-none transition focus:border-[#d00000]";

export default function ContactoForm() {
  const [enviado, setEnviado] = useState(false);

  const enviar = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    const datos = new FormData(evento.currentTarget);
    const leer = (nombre: string) => String(datos.get(nombre) ?? "").trim();

    const cuerpo = [
      `Nombre: ${leer("nombre")}`,
      `Teléfono: ${leer("telefono")}`,
      `Correo: ${leer("correo")}`,
      `Mensaje: ${leer("mensaje")}`,
    ].join("\n");

    const mailto = `mailto:${correoTrafico}?subject=${encodeURIComponent("Contacto Transportes Lujav")}&body=${encodeURIComponent(cuerpo)}`;
    setEnviado(true);
    window.open(mailto);
  };

  return (
    <section className="bg-white px-3 py-3 font-sans text-[#171717] sm:px-4">
      <div className="rounded-[1.75rem] bg-[#f7f7f7] px-5 py-6 sm:rounded-[2rem] sm:px-7 sm:py-8">
        {enviado ? (
          <div>
            <h2 className="text-2xl font-semibold tracking-[-0.04em] text-[#d00000]">
              Si necesita ayuda, contáctese.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#171717]/70">
              Llámenos al{" "}
              <a href="tel:9242427410" className="font-medium text-[#d00000]">
                924 24 27 410
              </a>{" "}
              o escriba a{" "}
              <a href={`mailto:${correoTrafico}`} className="font-medium text-[#d00000]">
                {correoTrafico}
              </a>
              .
            </p>
          </div>
        ) : (
          <form onSubmit={enviar}>
            <h2 className="text-2xl font-semibold tracking-[-0.04em]">Escríbanos</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                Nombre
                <input name="nombre" required autoComplete="name" className={campo} />
              </label>
              <label className="block text-sm font-medium">
                Teléfono
                <input name="telefono" type="tel" required autoComplete="tel" className={campo} />
              </label>
              <label className="block text-sm font-medium sm:col-span-2">
                Correo
                <input name="correo" type="email" required autoComplete="email" className={campo} />
              </label>
              <label className="block text-sm font-medium sm:col-span-2">
                Mensaje
                <textarea name="mensaje" required rows={5} className={`${campo} resize-none`} />
              </label>
            </div>
            <button
              type="submit"
              className="mt-5 inline-flex rounded-lg bg-[#d00000] px-5 py-2.5 font-sans text-sm font-medium tracking-normal text-white transition hover:bg-[#b00000]"
            >
              Enviar mensaje
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
