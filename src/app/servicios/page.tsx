import type { Metadata } from "next";
import Clima from "@/components/Clima";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ServiciosDetalle from "@/components/ServiciosDetalle";
import ServiciosEncabezado from "@/components/ServiciosEncabezado";
import ServiciosOferta from "@/components/ServiciosOferta";

export const metadata: Metadata = {
  title: "Servicios | Transportes Lujav",
  description:
    "Contenedores, granel, refrigerados, equipo pesado, almacén y maniobras de Transportes Lujav.",
  alternates: {
    canonical: "/servicios",
  },
};

export default function PaginaServicios() {
  return (
    <main className="flex flex-1 flex-col">
      <Navbar />
      <ServiciosEncabezado />
      <ServiciosOferta />
      <ServiciosDetalle />
      <Cta />
      <Footer />
      <Clima />
    </main>
  );
}
