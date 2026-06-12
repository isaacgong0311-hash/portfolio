import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Isaac Gong — Quantitative Developer",
  description:
    "High school developer building quantitative finance tools in C++ and Python. AIME qualifier.",
  openGraph: {
    title: "Isaac Gong — Quantitative Developer",
    description: "Options pricing engines, backtesting frameworks, and math competitions.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body className="bg-[#060914] text-slate-100 font-sans antialiased">{children}</body>
    </html>
  );
}
