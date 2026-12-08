import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { preload } from "react-dom";
import Preloader from "@/components/Preloader";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.transporteslujav.com.mx"),
  alternates: {
    canonical: "/",
  },
  title: "Transportes Lujav",
  description:
    "Transportes Lujav. Más de 30 años moviendo carga pesada, sobredimensionada y de proyecto, con flota propia y servicio 24/7.",
  icons: {
    icon: "/tls.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  preload("/descargar.jpg", { as: "image", fetchPriority: "high" });

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Preloader />
        {children}
      </body>
    </html>
  );
}
