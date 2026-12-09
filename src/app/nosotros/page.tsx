import type { Metadata } from "next";
import Clima from "@/components/Clima";
import Cta from "@/components/Cta";
import Empresas from "@/components/Empresas";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import NosotrosCifras from "@/components/NosotrosCifras";
import NosotrosEncabezado from "@/components/NosotrosEncabezado";
import NosotrosIdentidad from "@/components/NosotrosIdentidad";

export const metadata: Metadata = {
  title: "Nosotros | Transportes Lujav",
  description:
    "Transportes Lujav. Más de 30 años de transporte terrestre, con cobertura en México, Estados Unidos y Centroamérica.",
  alternates: {
    canonical: "/nosotros",
  },
};

export default function PaginaNosotros() {
  return (
    <main className="flex flex-1 flex-col">
      <Navbar />
      <NosotrosEncabezado />
      <NosotrosCifras />
      <NosotrosIdentidad />
      <Empresas />
      <Cta />
      <Footer />
      <Clima />
    </main>
  );
}
