import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Isaac Gong — Quantitative Developer",
  description: "High school developer building quantitative finance tools. AIME qualifier.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={mono.variable}>
      <body className="font-mono bg-[#060402] text-[#ff8c00] h-screen overflow-hidden">
        {children}
      </body>
    </html>
  );
}
