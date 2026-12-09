import type { Metadata } from "next";
import Clima from "@/components/Clima";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProyectosEncabezado from "@/components/ProyectosEncabezado";
import ProyectosGaleria from "@/components/ProyectosGaleria";

export const metadata: Metadata = {
  title: "Proyectos | Transportes Lujav",
  description:
    "Galería de carga de proyecto de Transportes Lujav: carretera, patio y maniobra.",
  alternates: {
    canonical: "/proyectos",
  },
};

export default function PaginaProyectos() {
  return (
    <main className="flex flex-1 flex-col">
      <Navbar />
      <ProyectosEncabezado />
      <ProyectosGaleria />
      <Cta />
      <Footer />
      <Clima />
    </main>
  );
}
