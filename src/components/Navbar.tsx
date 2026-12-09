"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";

const flashQuotes = "/flash-quote";

function Icono({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-7"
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
    href: "/#inicio",
    icono: (
      <Icono>
        <path d="M4 10.5 L12 4 L20 10.5 V20 H15 V14 H9 V20 H4 Z" />
      </Icono>
    ),
  },
  {
    etiqueta: "Servicios",
    href: "/servicios",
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
    href: "/nosotros",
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
    href: "/proyectos",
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
    href: "/contacto",
    icono: (
      <Icono>
        <path d="M8 3 H11 L12.5 7 L10.5 8.5 C11.4 10.4 13.6 12.6 15.5 13.5 L17 11.5 L21 13 V16 C21 17.1 20.1 18 19 18 C10.7 18 6 13.3 6 5 C6 3.9 6.9 3 8 3 Z" />
      </Icono>
    ),
  },
];

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);
  const ruta = usePathname();
  const [activo, setActivo] = useState("/#inicio");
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
        if (id === "empresas") setActivo("/#empresas");
        else if (id === "servicios") setActivo("/#servicios");
        else if (id === "contacto") setActivo("/#contacto");
        else if (id === "inicio") setActivo("/#inicio");
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.15, 0.4] },
    );

    secciones.forEach((seccion) => observer.observe(seccion));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = abierto ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [abierto]);

  useEffect(() => {
    if (!abierto) return;
    const cerrar = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") setAbierto(false);
    };
    window.addEventListener("keydown", cerrar);
    return () => window.removeEventListener("keydown", cerrar);
  }, [abierto]);

  const cerrarMenu = () => {
    document.body.style.overflow = "";
    setAbierto(false);
  };

  return (
    <>
      {ruta === flashQuotes ? null : (
        <a
          href={flashQuotes}
          className={`sticky top-0 z-40 block bg-[#d00000] px-4 py-2 pr-16 text-center text-[13px] text-[#f6e7c4] transition-transform duration-300 sm:text-sm ${
            oculto ? "pointer-events-none" : ""
          }`}
          style={{ transform: oculto ? "translateY(-100%)" : "translateY(0)" }}
        >
          Cotiza tu carga en minutos con Flash Quote · Ir ahora →
        </a>
      )}

      <button
        type="button"
        className={`menu-boton fixed top-1.5 right-3 z-[60] flex size-10 items-center justify-center rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.18)] ${
          abierto ? "bg-[#d00000] text-white" : "bg-white text-[#d00000]"
        }`}
        aria-label={abierto ? "Cerrar menú" : "Menú"}
        aria-expanded={abierto}
        aria-controls="menu-principal"
        onClick={() => (abierto ? cerrarMenu() : setAbierto(true))}
      >
        <span className={`menu-icono ${abierto ? "menu-icono-abierto" : ""}`}>
          <span className="menu-linea menu-linea-1" />
          <span className="menu-linea menu-linea-2" />
          <span className="menu-linea menu-linea-3" />
        </span>
      </button>

      {abierto ? (
        <div
          id="menu-principal"
          className="menu-panel fixed inset-0 z-50 flex flex-col bg-white text-[#d00000]"
        >
          <div
            className="menu-fila flex items-center justify-between px-6 py-4 pr-16 sm:px-10"
            style={{ animationDelay: "40ms" }}
          >
            <p className="text-sm font-medium tracking-[0.16em] uppercase">
              Transportes Lujav
            </p>
          </div>
          <nav aria-label="Principal" className="flex min-h-0 flex-1 flex-col">
            <ul className="flex min-h-0 flex-1 flex-col">
              {pestanas.map((pestana, indice) => {
                const paginas: Record<string, string> = {
                  Servicios: "/servicios",
                  Nosotros: "/nosotros",
                  Proyectos: "/proyectos",
                  "Flash Quote": "/flash-quote",
                  Contacto: "/contacto",
                };
                const pagina = paginas[pestana.etiqueta] ?? "";
                const actual = pagina
                  ? ruta === pagina
                  : ruta === "/" && pestana.href === activo;
                return (
                  <li
                    key={pestana.etiqueta}
                    className="menu-fila flex min-h-0 flex-1"
                    style={{ animationDelay: `${120 + indice * 70}ms` }}
                  >
                    <a
                      href={pestana.href}
                      aria-current={actual ? "page" : undefined}
                      onClick={cerrarMenu}
                      className={`flex flex-1 items-center gap-4 border-t border-[#d00000]/10 px-6 text-3xl font-semibold tracking-[-0.03em] sm:px-10 sm:text-5xl ${
                        actual ? "bg-[#d00000] text-white" : "hover:bg-[#d00000]/5"
                      }`}
                    >
                      {pestana.icono}
                      {pestana.etiqueta}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      ) : null}
    </>
  );
}
