import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vela Dental Studio | Boutique Cosmetic Dentistry in Austin, TX",
  description:
    "Quiet restorative artistry, bespoke porcelain veneers, and minimally invasive cosmetic dentistry on South Congress Avenue in Austin, Texas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${inter.variable}`}
    >
      <body className="font-sans bg-alabaster text-charcoal antialiased">
        {children}
      </body>
    </html>
  );
}
