import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "VERTEX — Centro de Desarrollo Tecnológico",
    template: "%s — VERTEX",
  },
  description:
    "Portal institucional del Centro VERTEX: Realidad Extendida, Videojuegos e Informática Industrial.",
  keywords: [
    "VERTEX",
    "XR",
    "Realidad Virtual",
    "Videojuegos",
    "Informática Industrial",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="bg-slate-950 text-white antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
