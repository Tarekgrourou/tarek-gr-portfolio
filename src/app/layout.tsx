import type { Metadata } from "next";
import { Inter, Inter_Tight, EB_Garamond } from "next/font/google";
import NavBar from "@/components/NavBar";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-inter-tight",
});

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-eb-garamond",
});

export const metadata: Metadata = {
  title: "Brutalist Portfolio",
  description: "A technical manual in an art gallery.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${ebGaramond.variable} ${interTight.variable} antialiased`}
      >
        <NavBar />
        {children}
      </body>
    </html>
  );
}
