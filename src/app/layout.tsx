import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans, Poppins, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-plus-jakarta"
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins"
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains"
});

export const metadata: Metadata = {
  title: "Manan Badala — Data Analytics & AI Portfolio | Python, SQL, Power BI",
  description:
    "Portfolio of Manan Badala, an Electronics & Computer Engineering student building Applied AI systems (OpsMind, Text-to-SQL, RiskLens) and Data Analytics solutions.",
  keywords: [
    "Manan Badala",
    "Data Analytics & AI",
    "AI Projects",
    "SQL",
    "Power BI",
    "LangGraph",
    "Python",
    "Portfolio"
  ],
  openGraph: {
    title: "Manan Badala — Analytics & AI Portfolio",
    description:
      "Python • SQL • Multi-Agent AI • Power BI — AI systems, analytics dashboards, and academic qualifications.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${plusJakarta.variable} ${poppins.variable} ${jetbrainsMono.variable} font-body bg-base text-ink antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
