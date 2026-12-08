"use client";

import { useEffect, useState } from "react";

const VERACRUZ = { latitud: 19.1738, longitud: -96.1342 };

function condicion(codigo: number) {
  if (codigo === 0) return "Despejado";
  if (codigo === 1) return "Mayormente despejado";
  if (codigo === 2) return "Parcialmente nublado";
  if (codigo === 3) return "Nublado";
  if (codigo === 45 || codigo === 48) return "Niebla";
  if (codigo >= 51 && codigo <= 57) return "Llovizna";
  if (codigo >= 61 && codigo <= 67) return "Lluvia";
  if (codigo >= 71 && codigo <= 77) return "Nieve";
  if (codigo >= 80 && codigo <= 82) return "Chubascos";
  if (codigo >= 95) return "Tormenta";
  return "Veracruz";
}

export default function Clima() {
  const [clima, setClima] = useState<{ grados: number; texto: string } | null>(
    null,
  );

  useEffect(() => {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${VERACRUZ.latitud}&longitude=${VERACRUZ.longitud}&current=temperature_2m,weather_code&timezone=America%2FMexico_City`;

    fetch(url)
      .then((respuesta) => respuesta.json())
      .then((datos) => {
        const grados = datos?.current?.temperature_2m;
        const codigo = datos?.current?.weather_code;
        if (typeof grados !== "number" || typeof codigo !== "number") return;
        setClima({ grados: Math.round(grados), texto: condicion(codigo) });
      })
      .catch(() => setClima(null));
  }, []);

  return (
    <aside
      aria-label="Clima en Veracruz"
      className="fixed right-3 bottom-24 z-30 rounded-2xl border border-[#d00000]/15 bg-white px-3 py-2 text-[#d00000] shadow-[0_16px_40px_rgba(208,0,0,0.12)] md:right-[16.5rem] md:bottom-4"
    >
      <p className="text-[10px] font-medium tracking-[0.16em] uppercase">
        Veracruz
      </p>
      <p className="text-lg leading-none font-semibold">
        {clima ? `${clima.grados}°` : "—"}
      </p>
      <p className="mt-1 text-xs">{clima ? clima.texto : "Cargando clima"}</p>
    </aside>
  );
}
