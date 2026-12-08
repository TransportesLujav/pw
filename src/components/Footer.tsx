import Reveal from "@/components/Reveal";

const columnas = [
  {
    titulo: "Acceso rápido",
    enlaces: [
      { etiqueta: "Nosotros", href: "#servicios" },
      { etiqueta: "Proyectos", href: "#servicios" },
      { etiqueta: "FlasH Quotes", href: "#servicios" },
      { etiqueta: "Contacto", href: "#servicios" },
    ],
  },
  {
    titulo: "Made by",
    enlaces: [
      { etiqueta: "MetaWeb Dev Solutions", href: "metawebdevsolutions.com" },
    ],
  },
  {
    titulo: "Contacto",
    enlaces: [
      { etiqueta: "924 24 27 410", href: "tel:9242427410" },
      { etiqueta: "924 10 25 856", href: "tel:9241025856" },
      { etiqueta: "922 10 63 949", href: "tel:9221063949" },
      {
        etiqueta: "trafico@transporteslujav.com.mx",
        href: "mailto:trafico@transporteslujav.com.mx",
      },
    ],
  },
];

function IconoCorreo() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M4 7 L12 13 L20 7" />
    </svg>
  );
}

function IconoTelefono() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M8 3 H11 L12.5 7 L10.5 8.5 C11.4 10.4 13.6 12.6 15.5 13.5 L17 11.5 L21 13 V16 C21 17.1 20.1 18 19 18 C10.7 18 6 13.3 6 5 C6 3.9 6.9 3 8 3 Z" />
    </svg>
  );
}

function IconoWhatsapp() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="currentColor">
      <path d="M12.04 3C7.33 3 3.5 6.82 3.5 11.52c0 1.5.4 2.96 1.15 4.24L3.4 20.6l4.97-1.22a8.6 8.6 0 0 0 3.67.82h.01c4.71 0 8.54-3.82 8.54-8.52C20.59 6.82 16.76 3 12.04 3Zm4.9 12.16c-.2.58-1.18 1.1-1.64 1.16-.42.06-.96.08-1.55-.1-.36-.1-.82-.26-1.41-.51-2.48-1.07-4.1-3.57-4.22-3.74-.12-.17-1.01-1.34-1.01-2.56s.64-1.82.87-2.07c.22-.25.49-.31.65-.31h.47c.15 0 .35-.06.55.42.2.5.69 1.72.75 1.84.06.12.1.27.02.43-.08.17-.12.27-.24.41-.12.15-.25.33-.36.44-.12.12-.24.25-.1.48.14.23.62 1.02 1.33 1.66.92.82 1.69 1.07 1.93 1.19.24.12.38.1.52-.06.14-.17.6-.7.76-.94.16-.23.32-.2.54-.12.22.08 1.4.66 1.64.78.24.12.4.17.46.27.06.1.06.58-.14 1.16Z" />
    </svg>
  );
}

const iconos = [
  {
    etiqueta: "Correo",
    href: "mailto:trafico@transporteslujav.com.mx",
    icono: <IconoCorreo />,
  },
  {
    etiqueta: "Teléfono",
    href: "tel:9242427410",
    icono: <IconoTelefono />,
  },
  {
    etiqueta: "WhatsApp",
    href: "https://wa.me/529242427410",
    icono: <IconoWhatsapp />,
  },
];

export default function Footer() {
  return (
    <footer className="bg-white font-sans">
      <Reveal className="overflow-hidden rounded-t-[1.75rem] rounded-b-none bg-black px-6 pt-14 text-white sm:rounded-t-[2.5rem] sm:px-10 lg:px-16">
        <div className="flex flex-col items-center gap-12">
          <div className="grid w-full max-w-4xl gap-10 text-center sm:grid-cols-3">
            {columnas.map((columna) => (
              <nav key={columna.titulo} aria-label={columna.titulo}>
                <p className="text-sm font-medium tracking-[0.16em] text-white/45 uppercase">
                  {columna.titulo}
                </p>
                <ul className="mt-5 space-y-3">
                  {columna.enlaces.map((enlace) => (
                    <li key={enlace.etiqueta}>
                      <a
                        href={enlace.href}
                        className="text-sm leading-6 text-white/75 hover:text-white"
                      >
                        {enlace.etiqueta}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
          <ul className="flex justify-center gap-3">
            {iconos.map((icono) => (
              <li key={icono.etiqueta}>
                <a
                  href={icono.href}
                  aria-label={icono.etiqueta}
                  className="flex size-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-black"
                >
                  {icono.icono}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-16 pb-2 text-center text-[clamp(1.85rem,8.6vw,10rem)] leading-none font-semibold tracking-[-0.055em] whitespace-nowrap text-white">
          Transportes Lujav
        </p>
      </Reveal>
    </footer>
  );
}
