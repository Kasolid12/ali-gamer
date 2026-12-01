import type { Metadata } from "next";
import { Chakra_Petch, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";

const chakraPetch = Chakra_Petch({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: `${siteConfig.brandName} — Open Mabar Hub | MLBB, Valorant, Dead by Daylight & All PC/Mobile Games`,
  description: siteConfig.description,
  openGraph: {
    title: `${siteConfig.brandName} — Open Mabar Hub (PC & Mobile)`,
    description: siteConfig.description,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${chakraPetch.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} dark scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#05050A] text-[#F1F5F9] font-sans selection:bg-[#00F0FF]/30 selection:text-[#00F0FF] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
