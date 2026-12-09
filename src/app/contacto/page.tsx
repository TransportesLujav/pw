import type { Metadata } from "next";
import Clima from "@/components/Clima";
import ContactoEncabezado from "@/components/ContactoEncabezado";
import ContactoForm from "@/components/ContactoForm";
import ContactoOficina from "@/components/ContactoOficina";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Contacto | Transportes Lujav",
  description:
    "Oficina de Transportes Lujav en Carretera Veracruz - Poza Rica, Tramo Santa Fé - San Julián km 3.7. Teléfono 924 24 27 410.",
  alternates: {
    canonical: "/contacto",
  },
};

export default function PaginaContacto() {
  return (
    <main className="flex flex-1 flex-col">
      <Navbar />
      <ContactoEncabezado />
      <ContactoOficina />
      <ContactoForm />
      <Footer />
      <Clima />
    </main>
  );
}
