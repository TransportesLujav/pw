import Cta from "@/components/Cta";
import Empresas from "@/components/Empresas";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Servicios from "@/components/Servicios";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <Empresas />
      <Servicios />
      <Cta />
      <Footer />
    </main>
  );
}
