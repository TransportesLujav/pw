"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const flashQuotes = "mailto:trafico@transporteslujav.com.mx";

function Icono({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      {children}
    </svg>
  );
}

const pestanas: { etiqueta: string; href: string; icono: ReactNode }[] = [
  {
    etiqueta: "Inicio",
    href: "#inicio",
    icono: (
      <Icono>
        <path d="M4 10.5 L12 4 L20 10.5 V20 H15 V14 H9 V20 H4 Z" />
      </Icono>
    ),
  },
  {
    etiqueta: "Servicios",
    href: "#servicios",
    icono: (
      <Icono>
        <path d="M4 7 H20 V17 H4 Z" />
        <path d="M8 7 V5 H16 V7" />
        <path d="M4 12 H20" />
      </Icono>
    ),
  },
  {
    etiqueta: "Nosotros",
    href: "#empresas",
    icono: (
      <Icono>
        <path d="M8 11 a3 3 0 1 0 0.01 0" />
        <path d="M16 11 a3 3 0 1 0 0.01 0" />
        <path d="M3.5 19 c.6-3 2.4-4.5 4.5-4.5 s3.9 1.5 4.5 4.5" />
        <path d="M11.5 19 c.6-3 2.4-4.5 4.5-4.5 s3.9 1.5 4.5 4.5" />
      </Icono>
    ),
  },
  {
    etiqueta: "Proyectos",
    href: "#servicios",
    icono: (
      <Icono>
        <path d="M3 7 H9 L11 9 H21 V19 H3 Z" />
      </Icono>
    ),
  },
  {
    etiqueta: "Flash Quote",
    href: flashQuotes,
    icono: (
      <Icono>
        <path d="M13 3 L5 13 H11 L10 21 L19 10 H13 Z" />
      </Icono>
    ),
  },
  {
    etiqueta: "Contacto",
    href: "#contacto",
    icono: (
      <Icono>
        <path d="M8 3 H11 L12.5 7 L10.5 8.5 C11.4 10.4 13.6 12.6 15.5 13.5 L17 11.5 L21 13 V16 C21 17.1 20.1 18 19 18 C10.7 18 6 13.3 6 5 C6 3.9 6.9 3 8 3 Z" />
      </Icono>
    ),
  },
];

export default function Navbar() {
  const [expandido, setExpandido] = useState(true);
  const [activo, setActivo] = useState("#inicio");
  const [oculto, setOculto] = useState(false);
  const ultimo = useRef(0);

  useEffect(() => {
    ultimo.current = window.scrollY;

    const alDesplazar = () => {
      const actual = window.scrollY;
      const delta = actual - ultimo.current;

      if (actual <= 8) setOculto(false);
      else if (delta > 6) setOculto(true);
      else if (delta < -6) setOculto(false);

      ultimo.current = actual;
    };

    window.addEventListener("scroll", alDesplazar, { passive: true });
    return () => window.removeEventListener("scroll", alDesplazar);
  }, []);

  useEffect(() => {
    const secciones = ["inicio", "empresas", "servicios", "contacto"]
      .map((id) => document.getElementById(id))
      .filter((seccion): seccion is HTMLElement => seccion !== null);

    const observer = new IntersectionObserver(
      (entradas) => {
        const visible = entradas
          .filter((entrada) => entrada.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const id = visible.target.id;
        if (id === "empresas") setActivo("#empresas");
        else if (id === "servicios") setActivo("#servicios");
        else if (id === "contacto") setActivo("#contacto");
        else if (id === "inicio") setActivo("#inicio");
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.15, 0.4] },
    );

    secciones.forEach((seccion) => observer.observe(seccion));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a
        href={flashQuotes}
        className={`sticky top-0 z-40 block bg-[#d00000] px-4 py-2 text-center text-[13px] text-[#f6e7c4] transition-transform duration-300 sm:text-sm ${
          oculto ? "pointer-events-none" : ""
        }`}
        style={{ transform: oculto ? "translateY(-100%)" : "translateY(0)" }}
      >
        Cotiza tu carga en minutos con Flash Quote · Ir ahora →
      </a>

      <aside
        className={`fixed z-40 transition-[width] duration-300 right-3 bottom-3 left-3 md:top-1/2 md:bottom-auto md:left-auto md:-translate-y-1/2 ${
          expandido ? "md:w-56" : "md:w-[4.75rem]"
        }`}
      >
        <nav
          aria-label="Principal"
          className="rounded-[1.75rem] border border-[#d00000]/15 bg-white p-2 text-[#d00000] shadow-[0_16px_40px_rgba(208,0,0,0.12)] md:p-3"
        >
          <button
            type="button"
            className={`hidden w-full items-center gap-3 rounded-xl px-2 py-2 text-sm font-medium text-[#d00000] hover:bg-[#d00000]/5 md:flex ${
              expandido ? "" : "justify-center"
            }`}
            aria-expanded={expandido}
            onClick={() => setExpandido((valor) => !valor)}
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#d00000]/10">
              <Icono>
                {expandido ? (
                  <path d="M14 6 L18 12 L14 18 M6 12 H18" />
                ) : (
                  <path d="M10 6 L6 12 L10 18 M18 12 H6" />
                )}
              </Icono>
            </span>
            {expandido ? <span>Contraer</span> : null}
          </button>

          <ul className="flex flex-row items-center justify-between gap-1 md:mt-2 md:flex-col md:items-stretch">
            {pestanas.map((pestana) => {
              const actual =
                pestana.href === activo && pestana.etiqueta !== "Proyectos";
              return (
                <li key={pestana.etiqueta}>
                  <a
                    href={pestana.href}
                    aria-current={actual ? "page" : undefined}
                    aria-label={pestana.etiqueta}
                    title={pestana.etiqueta}
                    className={`flex items-center justify-center gap-3 rounded-xl px-2 py-2 text-sm transition-colors md:px-2 ${
                      expandido ? "md:justify-start" : ""
                    } ${
                      actual
                        ? "bg-[#d00000] font-medium text-white"
                        : "text-[#d00000] hover:bg-[#d00000]/10"
                    }`}
                  >
                    <span
                      className={`flex size-9 shrink-0 items-center justify-center rounded-xl ${
                        actual ? "bg-white/15" : "bg-[#d00000]/10"
                      }`}
                    >
                      {pestana.icono}
                    </span>
                    {expandido ? (
                      <span className="hidden md:inline">{pestana.etiqueta}</span>
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </>
  );
}
