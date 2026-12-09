import type { Metadata } from "next";
import Clima from "@/components/Clima";
import FlashQuoteForm from "@/components/FlashQuoteForm";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Flash Quote | Transportes Lujav",
  description:
    "Pida una cotización a Transportes Lujav. Un asesor le responde. El formulario no muestra un precio.",
  alternates: {
    canonical: "/flash-quote",
  },
};

export default function PaginaFlashQuote() {
  return (
    <main className="flex flex-1 flex-col">
      <Navbar />
      <FlashQuoteForm />
      <Footer />
      <Clima />
    </main>
  );
}
