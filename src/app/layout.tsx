import type { Metadata } from "next";
import { Baloo_2, Lilita_One } from "next/font/google";
import "./globals.css";

const lilita = Lilita_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-lilita",
});

const baloo = Baloo_2({
  subsets: ["latin"],
  variable: "--font-baloo",
});

export const metadata: Metadata = {
  title: "Lotería CDMX · 189 lugares para descubrir la ciudad",
  description:
    "Explora la Ciudad de México como una lotería: saca una carta al azar, arma tu plan del día y colecciona los lugares que ya visitaste.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${lilita.variable} ${baloo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
