import type { Metadata } from "next";
import Clima from "@/components/Clima";
import Cta from "@/components/Cta";
import Empresas from "@/components/Empresas";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Servicios from "@/components/Servicios";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Navbar />
      <Hero />
      <Empresas />
      <Servicios />
      <Cta />
      <Footer />
      <Clima />
    </main>
  );
}
