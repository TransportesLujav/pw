"use client";

import Image from "next/image";
import { useState, type FormEvent, type ReactNode } from "react";

const correoTrafico = "trafico@transporteslujav.com.mx";

const ciudades = [
  "Ciudad de México",
  "Guadalajara",
  "Monterrey",
  "Puebla",
  "Veracruz",
  "Otra",
];

const unidades = [
  {
    id: "Rabón",
    titulo: "Rabón",
    texto: "Camión rabón",
    icono: <IconoRabon />,
  },
  {
    id: "Porta contenedores",
    titulo: "Porta contenedores",
    texto: "Contenedores",
    icono: <IconoContenedor />,
  },
  {
    id: "Plataforma",
    titulo: "Plataforma",
    texto: "20 y 30 ft",
    icono: <IconoPlataforma />,
  },
  {
    id: "Especializada",
    titulo: "Especializada",
    texto: "Maquinaria y equipo pesado",
    icono: <IconoEspecial />,
  },
];

const modalidades = [
  { id: "Sencillo", texto: "Modalidad sencilla" },
  { id: "Full", texto: "Modalidad full" },
];

const campo =
  "w-full rounded-xl border border-black/10 bg-white px-3 py-2.5 font-sans text-sm font-normal leading-5 tracking-normal text-[#171717] normal-case outline-none transition focus:border-[#d00000]";

export default function FlashQuoteForm() {
  const [enviado, setEnviado] = useState(false);
  const [origen, setOrigen] = useState("");
  const [destino, setDestino] = useState("");
  const [origenOtra, setOrigenOtra] = useState("");
  const [destinoOtra, setDestinoOtra] = useState("");
  const [unidad, setUnidad] = useState(unidades[0].id);
  const [unidadEscrita, setUnidadEscrita] = useState("");
  const [modalidad, setModalidad] = useState(modalidades[0].id);

  const escrita = unidadEscrita.trim();
  const elegida = unidades.find((item) => item.id === unidad) ?? unidades[0];
  const unidadTexto = escrita || unidad;
  const sinModalidad = !escrita && unidad === "Especializada";

  const enviar = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    const datos = new FormData(evento.currentTarget);
    const leer = (nombre: string) => String(datos.get(nombre) ?? "").trim();
    const origenTexto = origen === "Otra" ? `Otra (${origenOtra.trim()})` : origen;
    const destinoTexto = destino === "Otra" ? `Otra (${destinoOtra.trim()})` : destino;

    const cuerpo = [
      `Nombre: ${leer("nombre")}`,
      `Teléfono: ${leer("telefono")}`,
      `Correo: ${leer("correo")}`,
      `Origen: ${origenTexto}`,
      `Destino: ${destinoTexto}`,
      `Unidad: ${unidadTexto}`,
      ...(sinModalidad ? [] : [`Modalidad: ${modalidad}`]),
    ].join("\n");

    const mailto = `mailto:${correoTrafico}?subject=${encodeURIComponent("Cotización Flash Quote")}&body=${encodeURIComponent(cuerpo)}`;
    setEnviado(true);
    window.scrollTo({ top: 0 });
    window.open(mailto);
  };

  const intercambiar = () => {
    setOrigen(destino);
    setDestino(origen);
    setOrigenOtra(destinoOtra);
    setDestinoOtra(origenOtra);
  };

  if (enviado) {
    return (
      <section className="flex h-svh flex-col bg-white px-3 pb-3 font-sans sm:px-4">
        <div className="relative isolate min-h-0 flex-1 overflow-hidden rounded-[1.75rem] sm:rounded-[2rem]">
          <Image src="/descargar.jpg" alt="" fill sizes="100vw" className="object-cover" />
          <div className="relative flex h-full flex-col justify-end px-6 py-10 text-white sm:px-10 sm:py-14">
            <p className="text-sm font-medium tracking-[0.16em] text-white/70 uppercase">
              Flash Quote
            </p>
            <h2 className="mt-4 max-w-3xl text-[clamp(2.25rem,5vw,4.25rem)] leading-[0.95] font-semibold tracking-[-0.04em]">
              En breve un asesor le dará su cotización.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/80">
              Si necesita ayuda, contáctese al{" "}
              <a href="tel:9242427410" className="text-white">
                924 24 27 410
              </a>{" "}
              o a{" "}
              <a href={`mailto:${correoTrafico}`} className="text-white">
                {correoTrafico}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white px-3 py-3 font-sans text-[#171717] sm:px-4">
      <div className="rounded-[1.75rem] bg-[#f7f7f7] p-3 sm:rounded-[2rem] sm:p-4">
        <form onSubmit={enviar} className="rounded-2xl bg-white px-4 py-5 sm:px-6 sm:py-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold tracking-[-0.04em]">Cotización</h1>
              <p className="mt-1 text-sm leading-5 text-[#171717]/60">
                Origen, destino y unidad. Un asesor prepara la cotización.
              </p>
            </div>
            <p className="hidden rounded-full border border-black/10 px-3 py-1.5 text-xs font-medium text-[#171717]/55 sm:block">
              Flash Quote
            </p>
          </div>

          <div className="mt-6 grid items-end gap-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
            <Ruta
              nombre="origen"
              etiqueta="Origen"
              valor={origen}
              onChange={setOrigen}
              otra={origenOtra}
              onOtra={setOrigenOtra}
            />
            <button
              type="button"
              onClick={intercambiar}
              aria-label="Intercambiar origen y destino"
              className="mb-1 hidden size-9 items-center justify-center justify-self-center rounded-full border border-black/10 text-[#171717]/50 transition hover:border-[#d00000] hover:text-[#d00000] sm:flex"
            >
              <IconoIntercambio />
            </button>
            <Ruta
              nombre="destino"
              etiqueta="Destino"
              valor={destino}
              onChange={setDestino}
              otra={destinoOtra}
              onOtra={setDestinoOtra}
            />
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <Campo etiqueta="Nombre">
              <input name="nombre" required autoComplete="name" className={campo} />
            </Campo>
            <Campo etiqueta="Teléfono">
              <input name="telefono" type="tel" required autoComplete="tel" className={campo} />
            </Campo>
            <Campo etiqueta="Correo">
              <input name="correo" type="email" required autoComplete="email" className={campo} />
            </Campo>
          </div>

          <div
            className={`mt-6 grid gap-4 ${sinModalidad ? "" : "lg:grid-cols-[minmax(0,1fr)_15rem]"}`}
          >
            <fieldset>
              <legend className="text-[11px] font-semibold tracking-[0.14em] text-[#171717]/45 uppercase">
                Unidad
              </legend>
              <div className="mt-2 grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
                {unidades.map((item) => (
                  <Tarjeta
                    key={item.id}
                    name="unidad"
                    value={item.id}
                    titulo={item.titulo}
                    texto={item.texto}
                    icono={item.icono}
                    activo={!escrita && unidad === item.id}
                    onChange={() => {
                      setUnidad(item.id);
                      setUnidadEscrita("");
                    }}
                  />
                ))}
              </div>
              <input
                name="unidadEscrita"
                value={unidadEscrita}
                onChange={(evento) => setUnidadEscrita(evento.target.value)}
                placeholder="Escriba la unidad"
                aria-label="Escriba la unidad"
                className={`${campo} mt-2`}
              />
            </fieldset>

            {sinModalidad ? null : (
              <fieldset>
                <legend className="text-[11px] font-semibold tracking-[0.14em] text-[#171717]/45 uppercase">
                  Modalidad
                </legend>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {modalidades.map((item) => {
                    const activo = modalidad === item.id;
                    return (
                      <label
                        key={item.id}
                        className={`cursor-pointer rounded-xl border px-3 py-3 transition ${
                          activo
                            ? "border-[#d00000] bg-[#d00000]/[0.04]"
                            : "border-black/10 bg-white hover:border-[#d00000]/30"
                        }`}
                      >
                        <input
                          type="radio"
                          name="modalidad"
                          value={item.id}
                          checked={activo}
                          onChange={() => setModalidad(item.id)}
                          className="sr-only"
                        />
                        <span className="block text-sm font-medium tracking-normal">{item.id}</span>
                        <span className="mt-0.5 block text-xs font-normal tracking-normal text-[#171717]/50">
                          {item.texto}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            )}
          </div>

          <div className="mt-4 flex flex-col gap-3 rounded-xl border border-black/10 px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-4">
            <div className="flex items-center gap-3">
              <span className="text-[#d00000]">{escrita ? <IconoNota /> : elegida.icono}</span>
              <div>
                <p className="text-sm font-medium tracking-normal">
                  {escrita || elegida.titulo}
                </p>
                <p className="text-xs leading-5 tracking-normal text-[#171717]/55">
                  {escrita ? "Unidad escrita" : elegida.texto}
                  {sinModalidad ? "" : ` · ${modalidad}`}
                </p>
              </div>
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-lg bg-[#d00000] px-4 py-2.5 font-sans text-sm font-medium tracking-normal text-white transition hover:bg-[#b00000]"
            >
              Pedir cotización
            </button>
          </div>
        </form>

        <div className="mt-3 rounded-2xl bg-[linear-gradient(180deg,#ffffff_0%,#fff4f4_100%)] px-5 py-6 sm:px-6">
          <span className="flex size-9 items-center justify-center rounded-lg border border-[#d00000]/15 bg-white text-[#d00000]">
            <IconoNota />
          </span>
          <h2 className="mt-4 text-lg font-semibold tracking-[-0.03em]">
            Arma la cotización
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#171717]/65">
            Elija origen, destino y unidad. El precio lo prepara un asesor.
          </p>
        </div>
      </div>
    </section>
  );
}

function Campo({
  etiqueta,
  children,
}: {
  etiqueta: string;
  children: ReactNode;
}) {
  return (
    <label className="block font-sans font-normal tracking-normal normal-case">
      <span className="text-[11px] font-semibold tracking-[0.14em] text-[#171717]/45 uppercase">
        {etiqueta}
      </span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

function Ruta({
  nombre,
  etiqueta,
  valor,
  onChange,
  otra,
  onOtra,
}: {
  nombre: string;
  etiqueta: string;
  valor: string;
  onChange: (valor: string) => void;
  otra: string;
  onOtra: (valor: string) => void;
}) {
  return (
    <div>
      <Campo etiqueta={etiqueta}>
        <select
          name={nombre}
          required
          value={valor}
          onChange={(evento) => onChange(evento.target.value)}
          className={campo}
        >
          <option value="" disabled>
            Seleccione
          </option>
          {ciudades.map((ciudad) => (
            <option key={ciudad}>{ciudad}</option>
          ))}
        </select>
      </Campo>
      {valor === "Otra" ? (
        <input
          name={`${nombre}Otra`}
          required
          value={otra}
          onChange={(evento) => onOtra(evento.target.value)}
          placeholder="Ciudad"
          className={`${campo} mt-2`}
        />
      ) : null}
    </div>
  );
}

function Tarjeta({
  name,
  value,
  titulo,
  texto,
  icono,
  activo,
  onChange,
}: {
  name: string;
  value: string;
  titulo: string;
  texto: string;
  icono: ReactNode;
  activo: boolean;
  onChange: () => void;
}) {
  return (
    <label
      className={`flex cursor-pointer flex-col rounded-xl border px-3 py-3 transition ${
        activo
          ? "border-[#d00000] bg-[#d00000]/[0.04]"
          : "border-black/10 bg-white hover:border-[#d00000]/30"
      }`}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={activo}
        onChange={onChange}
        className="sr-only"
      />
      <span className={activo ? "text-[#d00000]" : "text-[#171717]/35"}>{icono}</span>
      <span className="mt-3 text-sm font-medium tracking-normal">{titulo}</span>
      <span className="mt-0.5 text-xs font-normal tracking-normal text-[#171717]/50">{texto}</span>
    </label>
  );
}

function IconoRabon() {
  return (
    <svg viewBox="0 0 36 20" aria-hidden="true" className="h-5 w-9" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M2 14 h8 V8 h6 l3 3 h7 v3" />
      <path d="M2 14 h24" />
      <circle cx="8" cy="15.5" r="2" />
      <circle cx="24" cy="15.5" r="2" />
    </svg>
  );
}

function IconoContenedor() {
  return (
    <svg viewBox="0 0 36 20" aria-hidden="true" className="h-5 w-9" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M2 14 V9 h7 l3 2 h16 v3" />
      <path d="M14 11 v3 M19 11 v3 M24 11 v3" />
      <circle cx="9" cy="15.5" r="2" />
      <circle cx="26" cy="15.5" r="2" />
    </svg>
  );
}

function IconoPlataforma() {
  return (
    <svg viewBox="0 0 36 20" aria-hidden="true" className="h-5 w-9" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M2 14 V9 h6 l3 3 h17" />
      <path d="M11 12 h18" />
      <circle cx="8" cy="15.5" r="2" />
      <circle cx="24" cy="15.5" r="2" />
    </svg>
  );
}

function IconoEspecial() {
  return (
    <svg viewBox="0 0 36 20" aria-hidden="true" className="h-5 w-9" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M2 14 V9 h6 l2 2 h8 l2-3 h8 v6" />
      <path d="M10 11 h8 v-3 h-6 Z" />
      <circle cx="8" cy="15.5" r="2" />
      <circle cx="16" cy="15.5" r="2" />
      <circle cx="26" cy="15.5" r="2" />
    </svg>
  );
}

function IconoIntercambio() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M4 6 H12 L9.5 3.5" />
      <path d="M12 10 H4 L6.5 12.5" />
    </svg>
  );
}

function IconoNota() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M4 2.5 h6 l2.5 2.5 V13.5 H4 Z" />
      <path d="M10 2.5 V5 h2.5" />
      <path d="M6 8 h4 M6 10.5 h4" />
    </svg>
  );
}
