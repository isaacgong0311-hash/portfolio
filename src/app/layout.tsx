import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono  = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Isaac Gong — Quantitative Developer",
  description: "High school freshman shipping quant finance tools, AI tutors, and hackathon projects. AIME qualifier.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body className="bg-[#09090b] text-zinc-100 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
