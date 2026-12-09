const direccion =
  "Carretera Veracruz - Poza Rica, Tramo Santa Fé - San Julián km 3.7, Veracruz, Ver.";

const mapa = `https://maps.google.com/maps?q=${encodeURIComponent(direccion)}&hl=es&z=15&output=embed`;

const telefonos = [
  { texto: "924 24 27 410", href: "tel:9242427410", nota: "Principal / 24/7" },
  { texto: "924 10 25 856", href: "tel:9241025856", nota: "Línea adicional" },
  { texto: "922 10 63 949", href: "tel:9221063949", nota: "Línea adicional" },
];

const horarios = [
  { dia: "Lunes a viernes", hora: "9:00 – 19:00" },
  { dia: "Sábado", hora: "9:00 – 14:00" },
  { dia: "Domingo", hora: "Cerrado" },
];

export default function ContactoOficina() {
  return (
    <section className="bg-white px-3 pt-3 font-sans text-[#171717] sm:px-4">
      <div className="grid gap-3 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div className="rounded-[1.75rem] bg-[#f7f7f7] px-5 py-6 sm:rounded-[2rem] sm:px-7 sm:py-8">
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#171717]/45 uppercase">
            Oficina
          </p>
          <p className="mt-3 text-lg font-semibold tracking-[-0.03em]">{direccion}</p>

          <ul className="mt-6 space-y-3">
            {telefonos.map((telefono) => (
              <li key={telefono.href}>
                <a href={telefono.href} className="text-sm font-medium text-[#d00000]">
                  {telefono.texto}
                </a>
                <p className="text-xs text-[#171717]/55">{telefono.nota}</p>
              </li>
            ))}
          </ul>

          <a
            href="mailto:trafico@transporteslujav.com.mx"
            className="mt-5 inline-flex text-sm font-medium text-[#d00000]"
          >
            trafico@transporteslujav.com.mx
          </a>

          <dl className="mt-6 space-y-2 border-t border-black/10 pt-5">
            {horarios.map((horario) => (
              <div key={horario.dia} className="flex items-baseline justify-between gap-4 text-sm">
                <dt>{horario.dia}</dt>
                <dd className="font-medium">{horario.hora}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative min-h-[22rem] overflow-hidden rounded-[1.75rem] bg-[#f7f7f7] sm:rounded-[2rem] lg:min-h-[32rem]">
          <iframe
            title="Oficina de Transportes Lujav"
            src={mapa}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
